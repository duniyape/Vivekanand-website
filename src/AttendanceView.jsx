import React, { useState, useEffect, useMemo } from 'react';
import { 
  Clock, ChevronRight, ChevronLeft, Settings, User, 
  ChevronDown, X, Lock, Plus, Trash2, CheckCircle, Edit2, Calendar, AlertCircle
} from 'lucide-react';

const AttendanceView = ({ onBack }) => {
  // --- ASSETS ---
  const leftVine = "/left.jpeg"; 
  const middleVivekananda = "/middle.jpeg";
  const rightVine = "/right.jpeg";

  const dummyEmployees = [
    { staffId: 'VAV-101', fullName: 'Rahul Sharma', subject: 'Maths' },
    { staffId: 'VAV-102', fullName: 'Priya Patel', subject: 'Physics' },
    { staffId: 'VAV-103', fullName: 'Arjun Das', subject: 'History' }
  ];

  // --- CORE STATE ---
  const [isAdmin, setIsAdmin] = useState(true);
  const [selectedStaffId, setSelectedStaffId] = useState(dummyEmployees[0].staffId);
  const [viewDate, setViewDate] = useState(new Date(2026, 0, 23)); 
  const [showModal, setShowModal] = useState(false);
  const [editingLeaveId, setEditingLeaveId] = useState(null);
  
  const [tempDates, setTempSelectedDates] = useState([]);
  const [leaveType, setLeaveType] = useState('Personal Leave');
  const [leaveNote, setLeaveNote] = useState(''); 

  const todayStr = "2026-01-23";
  const displayToday = "23 JAN";

  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('vav_attendance_map');
    return saved ? JSON.parse(saved) : {}; 
  });

  const [leaves, setLeaves] = useState(() => {
    const saved = localStorage.getItem('vav_leaves_list');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vav_attendance_map', JSON.stringify(attendance));
    localStorage.setItem('vav_leaves_list', JSON.stringify(leaves));
  }, [attendance, leaves]);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const getMonthInfo = (date) => {
    const y = date.getFullYear();
    const m = date.getMonth();
    const days = new Date(y, m + 1, 0).getDate();
    const first = new Date(y, m, 1).getDay();
    return { y, m, days, first };
  };

  const { y: viewYear, m: viewMonth, days: daysInMonth, first: firstDay } = getMonthInfo(viewDate);
  const activeEmployee = dummyEmployees.find(emp => emp.staffId === selectedStaffId);

  // Updated Stats to handle Half Days
  const stats = useMemo(() => {
    let sundays = 0; let presentCount = 0; let leaveCount = 0;
    for (let i = 1; i <= daysInMonth; i++) {
      const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const key = `${selectedStaffId}_${dStr}`;
      if (new Date(viewYear, viewMonth, i).getDay() === 0) sundays++;
      
      if (attendance[key] === 'Present') presentCount += 1;
      if (attendance[key] === 'Half Day') presentCount += 0.5;

      if (leaves.some(l => l.staffId === selectedStaffId && l.dates.includes(dStr) && l.status === 'APPROVED')) leaveCount++;
    }
    return { totalDays: daysInMonth, workingDays: daysInMonth - sundays, presentDays: presentCount, leaveDays: leaveCount };
  }, [viewMonth, viewYear, daysInMonth, attendance, leaves, selectedStaffId]);

  const getDayDetails = (day) => {
    const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const key = `${selectedStaffId}_${dStr}`;
    const dateObj = new Date(viewYear, viewMonth, day);
    const myLeave = leaves.find(l => l.staffId === selectedStaffId && l.dates.includes(dStr) && l.status === 'APPROVED');
    
    if (myLeave) return { label: 'Leave', status: 'approved', type: myLeave.type };
    if (dateObj.getDay() === 0) return { label: 'Holiday', status: 'holiday' };
    if (attendance[key]) return { label: attendance[key], status: attendance[key].toLowerCase().replace(" ", "-") };
    if (dStr < todayStr) return { label: 'Absent', status: 'absent' };
    return null;
  };

  const handleDateClick = (day) => {
    const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (new Date(viewYear, viewMonth, day).getDay() === 0) return;
    
    if (!isAdmin) {
      if (dStr === todayStr) {
        if (!attendance[`${selectedStaffId}_${todayStr}`]) toggleToday();
      } else {
        openLeaveModal();
      }
      return;
    }

    const key = `${selectedStaffId}_${dStr}`;
    setAttendance(prev => {
      const n = { ...prev };
      let newStatus;
      if (!n[key]) newStatus = 'Present';
      else if (n[key] === 'Present') newStatus = 'Half Day';
      else if (n[key] === 'Half Day') newStatus = 'Absent';
      else {
          delete n[key];
          alert(`Attendance cleared for ${day} ${monthNames[viewMonth]}`);
          return n;
      }
      
      n[key] = newStatus;
      alert(`Status for ${day} ${monthNames[viewMonth]} updated to: ${newStatus}`);
      return n;
    });
  };

  const toggleToday = () => {
    const key = `${selectedStaffId}_${todayStr}`;
    if (isAdmin || !attendance[key]) {
      setAttendance(prev => {
          const isMarking = !prev[key];
          alert(isMarking ? "Attendance marked for today!" : "Attendance cleared.");
          return { ...prev, [key]: isMarking ? 'Present' : undefined };
      });
    }
  };

  const openLeaveModal = (existingLeave = null) => {
    if (existingLeave) {
      setEditingLeaveId(existingLeave.id);
      setTempSelectedDates(existingLeave.dates);
      setLeaveType(existingLeave.type);
      setLeaveNote(existingLeave.note);
    } else {
      setEditingLeaveId(null);
      setTempSelectedDates([]);
      setLeaveType('Personal Leave');
      setLeaveNote('');
    }
    setShowModal(true);
  };

  const submitLeaveRequest = () => {
    if (tempDates.length === 0) return;
    if (editingLeaveId) {
      setLeaves(prev => prev.map(l => l.id === editingLeaveId ? 
        { ...l, type: leaveType, note: leaveNote, dates: tempDates, status: "PENDING" } : l
      ));
    } else {
      setLeaves(prev => [{ 
        id: Date.now(), staffId: selectedStaffId, type: leaveType, 
        note: leaveNote, dates: tempDates, status: "PENDING" 
      }, ...prev]);
    }
    setShowModal(false);
    alert("Leave request submitted successfully.");
  };

  return (
    <div className="min-h-screen bg-[#fcfafa] text-slate-900 pb-10 font-sans antialiased">
      
      {/* NAVIGATION - Updated to 95% width */}
      <div className="bg-slate-900 p-3 sticky top-0 z-50">
        <div className="w-[95%] mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex bg-slate-800 p-1 rounded-xl">
            <button onClick={() => setIsAdmin(true)} className={`px-5 py-1.5 rounded-lg text-[9px] font-black uppercase flex items-center gap-2 ${isAdmin ? 'bg-[#a34a4a] text-white' : 'text-slate-400'}`}><Settings size={12}/> Admin</button>
            <button onClick={() => setIsAdmin(false)} className={`px-5 py-1.5 rounded-lg text-[9px] font-black uppercase flex items-center gap-2 ${!isAdmin ? 'bg-[#a34a4a] text-white' : 'text-slate-400'}`}><User size={12}/> Staff</button>
          </div>
          <div className="relative min-w-[220px]">
            <select value={selectedStaffId} onChange={(e) => setSelectedStaffId(e.target.value)} className="w-full bg-slate-800 text-white text-[10px] font-black uppercase px-4 py-2.5 rounded-xl outline-none border border-slate-700">
              {dummyEmployees.map(emp => (<option key={emp.staffId} value={emp.staffId}>{emp.fullName}</option>))}
            </select>
          </div>
        </div>
      </div>

      {/* PROFILE */}
      <div className="w-[90%] mx-auto px-6 py-4 flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-4">
          <img src={leftVine} alt="decor" className="w-12 opacity-40" />
          <div className="w-16 h-16 rounded-full border-[3px] border-[#a34a4a] p-1 bg-white shadow-xl overflow-hidden">
             <img src={middleVivekananda} alt="profile" className="w-full h-full object-cover rounded-full" />
          </div>
          <img src={rightVine} alt="decor" className="w-12 opacity-40" />
        </div>
        <h1 className="text-xl font-black text-[#a34a4a] uppercase tracking-tighter mt-2">{activeEmployee?.fullName}</h1>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">{activeEmployee?.subject} Faculty</p>
      </div>

      <main className="w-[95%] mx-auto px-6 grid grid-cols-12 gap-5">
        <div className="col-span-12 lg:col-span-2 space-y-2">
          {[{ label: 'Days', val: stats.totalDays, color: 'bg-slate-800' }, { label: 'Work', val: stats.workingDays, color: 'bg-blue-400' }, { label: 'Present', val: stats.presentDays, color: 'bg-emerald-500' }, { label: 'Leaves', val: stats.leaveDays, color: 'bg-[#a34a4a]' }].map((s, i) => (
            <div key={i} className="bg-white p-3 rounded-xl border shadow-sm">
              <div className={`w-4 h-1 mb-2 rounded-full ${s.color}`} />
              <p className="text-slate-400 text-[7px] font-black uppercase tracking-widest">{s.label}</p>
              <p className="text-md font-black">{s.val}</p>
            </div>
          ))}
        </div>

        {/* CALENDAR */}
        <div className="col-span-12 lg:col-span-7">
          <div className="bg-white rounded-[2rem] border p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <button onClick={() => setViewDate(new Date(viewYear, viewMonth - 1, 1))} className="p-1.5 hover:bg-slate-100 rounded-full"><ChevronLeft size={18}/></button>
              <h2 className="text-md font-black uppercase text-slate-800">{monthNames[viewMonth]} {viewYear}</h2>
              <button onClick={() => setViewDate(new Date(viewYear, viewMonth + 1, 1))} className="p-1.5 hover:bg-slate-100 rounded-full"><ChevronRight size={18}/></button>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} className="text-center text-[9px] font-black text-slate-300 uppercase">{d}</div>)}
              {[...Array(firstDay)].map((_, i) => <div key={i} />)}
              {[...Array(daysInMonth)].map((_, i) => {
                const day = i + 1;
                const info = getDayDetails(day);
                const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                return (
                  <div key={day} onClick={() => handleDateClick(day)} 
                    className={`relative min-h-[70px] p-2 rounded-xl flex flex-col items-center border-2 text-[11px] font-black transition-all cursor-pointer
                    ${!info ? 'bg-slate-50/50 border-transparent text-slate-400' : ''}
                    ${info?.status === 'holiday' ? 'bg-slate-100 border-transparent text-slate-300' : ''}
                    ${info?.status === 'present' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : ''}
                    ${info?.status === 'half-day' ? 'bg-blue-50 border-blue-100 text-blue-600' : ''}
                    ${info?.status === 'absent' ? 'bg-red-50 border-red-100 text-red-500' : ''}
                    ${info?.status === 'approved' ? 'bg-orange-50 border-orange-200 text-orange-700' : ''}
                    ${dStr === todayStr ? 'ring-2 ring-[#a34a4a] ring-offset-1' : ''}
                    hover:border-[#a34a4a]
                  `}>
                    {day}
                    {info?.label && <span className="text-[6px] mt-1 opacity-70 uppercase">{info.label}</span>}
                    {info?.status === 'holiday' && <Lock size={8} className="mt-1 text-slate-300" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-3 flex flex-col gap-3">
          {/* TODAY'S CARD */}
          {!isAdmin && (
            <div className={`rounded-2xl p-4 text-white shadow-lg transition-all ${attendance[`${selectedStaffId}_${todayStr}`] === 'Present' ? 'bg-emerald-600' : 'bg-[#a34a4a] cursor-pointer active:scale-95'}`} 
                 onClick={() => !attendance[`${selectedStaffId}_${todayStr}`] && toggleToday()}>
              <p className="text-white/60 text-[8px] font-black uppercase tracking-widest">Attendance Status</p>
              <div className="flex items-end justify-between mt-1">
                  <div><h2 className="text-2xl font-black">{displayToday}</h2><p className="text-[9px] font-bold">Friday</p></div>
                  <div className={`px-4 py-2 rounded-lg font-black text-[9px] uppercase ${attendance[`${selectedStaffId}_${todayStr}`] === 'Present' ? 'bg-white/20' : 'bg-white text-[#a34a4a]'}`}>
                      {attendance[`${selectedStaffId}_${todayStr}`] === 'Present' ? "✓ Marked" : "Mark Present"}
                  </div>
              </div>
            </div>
          )}

          {!isAdmin && (
            <div className="bg-white rounded-2xl p-4 border shadow-sm hover:border-[#a34a4a] transition-all cursor-pointer" onClick={() => openLeaveModal()}>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 text-[#a34a4a] rounded-xl"><Plus size={16} /></div>
                <div><h3 className="text-[10px] font-black uppercase leading-none">Apply for {monthNames[viewMonth]}</h3><p className="text-[8px] text-slate-400 uppercase mt-1">Request leave</p></div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border shadow-sm flex flex-col flex-1 overflow-hidden min-h-[300px]">
            <div className="p-4 border-b bg-slate-50/50"><h3 className="font-black text-[9px] uppercase tracking-wider text-slate-700 flex items-center gap-2"><Clock size={12} className="text-[#a34a4a]"/> History</h3></div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {leaves.filter(l => l.staffId === selectedStaffId).map(l => (
                <div key={l.id} className={`p-3 rounded-xl border relative ${l.status === 'APPROVED' ? 'bg-orange-50/30 border-orange-100' : 'bg-white border-slate-100'}`}>
                  <div className={`absolute left-0 top-0 bottom-0 w-1 ${l.status === 'APPROVED' ? 'bg-emerald-500' : l.status === 'REJECTED' ? 'bg-red-500' : 'bg-orange-400'}`} />
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-[9px] font-black uppercase text-slate-800">{l.type}</p>
                      <span className={`text-[6px] font-black px-1.5 py-0.5 rounded-full ${l.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-600' : l.status === 'REJECTED' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>{l.status}</span>
                    </div>
                  </div>
                  <div className="space-y-1 bg-white/50 p-2 rounded-lg border border-slate-50 mb-2 text-[7px] font-bold text-slate-600">
                    <p className="flex items-center gap-1"><Calendar size={8}/> {l.dates[0]} to {l.dates[l.dates.length - 1]}</p>
                    <p className="text-[8px] text-slate-500 italic font-medium">"{l.note || 'No reason'}"</p>
                  </div>

                  {isAdmin && (
                    l.status === 'PENDING' ? (
                      <div className="grid grid-cols-2 gap-2 mt-1">
                        <button onClick={() => { setLeaves(prev => prev.map(x => x.id === l.id ? {...x, status: 'APPROVED'} : x)); alert("Leave Approved"); }} className="bg-emerald-600 text-white text-[8px] font-black py-1.5 rounded-lg uppercase">Approve</button>
                        <button onClick={() => { setLeaves(prev => prev.map(x => x.id === l.id ? {...x, status: 'REJECTED'} : x)); alert("Leave Rejected"); }} className="bg-slate-100 text-red-600 text-[8px] font-black py-1.5 rounded-lg uppercase">Reject</button>
                      </div>
                    ) : (
                      <button onClick={() => setLeaves(prev => prev.map(x => x.id === l.id ? {...x, status: 'PENDING'} : x))} className="w-full mt-1 bg-slate-900 text-white text-[8px] font-black py-1.5 rounded-lg uppercase flex items-center justify-center gap-1">
                        <Edit2 size={10}/> Modify Status
                      </button>
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-[2rem] p-6 relative">
            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-slate-300"><X size={20}/></button>
            <h2 className="text-md font-black text-slate-800 uppercase mb-1">{editingLeaveId ? 'Modify' : 'Request'} Leave</h2>
            <p className="text-[9px] font-black text-[#a34a4a] uppercase mb-4">{monthNames[viewMonth]} {viewYear}</p>
            
            <div className="grid grid-cols-7 gap-1 mb-4 bg-slate-50 p-3 rounded-2xl border">
              {[...Array(daysInMonth)].map((_, i) => {
                const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}`;
                return (
                  <button key={i} onClick={() => setTempSelectedDates(p => p.includes(dStr) ? p.filter(x => x !== dStr) : [...p, dStr])} 
                    className={`aspect-square rounded-lg text-[9px] font-black ${tempDates.includes(dStr) ? 'bg-[#a34a4a] text-white shadow-md' : 'bg-white text-slate-400 border border-slate-100'}`}>{i+1}</button>
                );
              })}
            </div>
            <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} className="w-full bg-slate-50 border rounded-lg px-3 py-2 text-[10px] font-black uppercase mb-3 outline-none">
              <option>Personal Leave</option><option>Sick Leave</option><option>Emergency Leave</option>
            </select>
            <textarea placeholder="Tell us why you need leave..." value={leaveNote} onChange={(e) => setLeaveNote(e.target.value)} className="w-full bg-slate-50 border rounded-lg px-3 py-2 text-[10px] font-bold mb-4 outline-none h-20 resize-none focus:border-[#a34a4a]" />
            <button onClick={submitLeaveRequest} className="w-full bg-[#a34a4a] text-white py-3 rounded-xl font-black text-[10px] uppercase shadow-lg">
              {editingLeaveId ? 'Update Request' : 'Submit Request'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceView;