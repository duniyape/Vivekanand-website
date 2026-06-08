import React, { useState } from 'react';
import { 
  ArrowLeft, Calendar, CheckCircle, Clock, 
  ChevronRight, ChevronLeft, Trash2, Lock, 
  AlertCircle, Send, X, Edit3 
} from 'lucide-react';

const AttendanceView = ({ employee, onBack }) => {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  
  // 1. Navigation & UI State
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  
  // 2. Attendance & Leave State
  const [attendance, setAttendance] = useState({ '2026-01-20': 'Present' });
  const [leaves, setLeaves] = useState([
    { id: 1, dates: ['2026-01-25'], type: 'Casual', status: 'APPROVED', reason: 'Personal Work' },
    { id: 2, dates: ['2026-01-28', '2026-01-30'], type: 'Medical', status: 'PENDING', reason: 'Health Checkup' }
  ]);

  // 3. Form State (For Requests)
  const [tempSelectedDates, setTempSelectedDates] = useState([]);
  const [leaveReason, setLeaveReason] = useState('');
  const [leaveType, setLeaveType] = useState('Casual');
  const [editingId, setEditingId] = useState(null);

  // Calendar Constants
  const viewMonth = viewDate.getMonth();
  const viewYear = viewDate.getFullYear();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const isCurrentMonth = viewMonth === today.getMonth() && viewYear === today.getFullYear();

  // Logic: Get Status for Calendar Day
  const getDayStatus = (day) => {
    const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const leave = leaves.find(l => l.dates.includes(dStr));
    if (leave) return { label: leave.status, type: 'leave', status: leave.status };
    if (attendance[dStr]) return { label: 'Present', type: 'attendance' };
    return null;
  };

  // Logic: Multi-select with Skip logic
  const handleToggleDate = (day) => {
    const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (new Date(dStr) < today && dStr !== todayStr) return; 
    setTempSelectedDates(prev => 
      prev.includes(dStr) ? prev.filter(d => d !== dStr) : [...prev, dStr]
    );
  };

  // Logic: Open Modal for Edit
  const openEditModal = (leave) => {
    setEditingId(leave.id);
    setTempSelectedDates(leave.dates);
    setLeaveReason(leave.reason);
    setLeaveType(leave.type);
    setShowLeaveModal(true);
  };

  // Logic: Submit/Update Request
  const submitRequest = () => {
    if (tempSelectedDates.length === 0 || !leaveReason) return alert("Select dates and provide a reason.");
    
    if (editingId) {
      setLeaves(leaves.map(l => l.id === editingId ? { ...l, dates: tempSelectedDates, reason: leaveReason, type: leaveType } : l));
    } else {
      const newReq = { id: Date.now(), dates: tempSelectedDates, type: leaveType, status: 'PENDING', reason: leaveReason };
      setLeaves([...leaves, newReq]);
    }
    
    setTempSelectedDates([]);
    setLeaveReason('');
    setEditingId(null);
    setShowLeaveModal(false);
  };

  return (
    <div className="min-h-screen bg-[#faf7f7] font-sans antialiased text-slate-900 p-3">
      <div className="max-w-6xl mx-auto">
        
        {/* COMPACT HEADER */}
        <header className="flex items-center justify-between mb-4 px-2">
          <button onClick={onBack} className="text-[#a34a4a] flex items-center gap-1 text-[9px] font-black uppercase">
            <ArrowLeft size={14} /> Back
          </button>
          <div className="text-center">
            <h1 className="text-xs font-black text-slate-800 uppercase tracking-tighter leading-none">{employee?.fullName || "Staff Portal"}</h1>
            <p className="text-[8px] font-bold text-[#a34a4a] uppercase">{monthNames[viewMonth]} {viewYear}</p>
          </div>
          <button 
            onClick={() => { setEditingId(null); setTempSelectedDates([]); setLeaveReason(''); setShowLeaveModal(true); }}
            className="bg-[#a34a4a] text-white px-3 py-1.5 rounded-lg text-[9px] font-black uppercase flex items-center gap-1.5 shadow-sm"
          >
            <Clock size={12} /> Request Leave
          </button>
        </header>

        <main className="grid grid-cols-12 gap-3">
          
          {/* COMPACT CALENDAR */}
          <div className="col-span-12 lg:col-span-7">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <button onClick={() => setViewDate(new Date(viewYear, viewMonth - 1, 1))} className="p-1 text-[#a34a4a] hover:bg-slate-50 rounded-lg"><ChevronLeft size={16}/></button>
                <h3 className="font-black text-[9px] uppercase tracking-widest text-slate-400">Attendance Log</h3>
                <button 
                  onClick={() => setViewDate(new Date(viewYear, viewMonth + 1, 1))} 
                  disabled={isCurrentMonth}
                  className={isCurrentMonth ? 'text-slate-200' : 'text-[#a34a4a] hover:bg-slate-50 rounded-lg'}
                >
                  {isCurrentMonth ? <Lock size={14}/> : <ChevronRight size={16}/>}
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                  <div key={d} className="text-center text-[8px] font-black text-slate-300 py-1">{d}</div>
                ))}
                {[...Array(firstDay)].map((_, i) => <div key={`empty-${i}`} />)}
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1;
                  const info = getDayStatus(day);
                  const isToday = day === today.getDate() && isCurrentMonth;
                  return (
                    <div key={day} className={`aspect-square rounded-lg flex flex-col items-center justify-center border text-[10px] font-bold transition-all ${
                      isToday ? 'border-[#a34a4a] bg-[#a34a4a]/5 ring-1 ring-[#a34a4a]/10' : 'border-slate-50'
                    } ${
                      info?.type === 'leave' ? (info.status === 'APPROVED' ? 'bg-orange-100 text-orange-600 border-orange-200' : 'bg-slate-100 text-slate-400 border-dashed') : 
                      info?.type === 'attendance' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50/50'
                    }`}>
                      {day}
                      {info && <span className="text-[5px] font-black uppercase tracking-tighter mt-0.5">{info.label}</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SIDEBARS */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-3">
            <div className="bg-[#a34a4a] rounded-2xl p-5 text-white shadow-md relative overflow-hidden flex-shrink-0">
              <div className="absolute top-0 right-0 p-4 opacity-10"><CheckCircle size={60}/></div>
              <p className="text-[8px] font-black uppercase opacity-60">Today's Presence</p>
              <div className="flex justify-between items-center mt-1">
                <h2 className="text-lg font-black uppercase leading-none">{today.getDate()} {monthNames[today.getMonth()].slice(0,3)}</h2>
                {attendance[todayStr] ? (
                  <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-[8px] font-black uppercase">Marked</span>
                ) : (
                  <button onClick={() => setAttendance({...attendance, [todayStr]: 'Present'})} className="bg-white text-[#a34a4a] px-4 py-1.5 rounded-xl text-[9px] font-black uppercase hover:scale-105 transition-all shadow-lg">Mark Present</button>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 flex-1 overflow-hidden flex flex-col">
              <h3 className="text-slate-400 font-black text-[9px] uppercase tracking-widest mb-3">Requests Waiting</h3>
              <div className="space-y-2 overflow-y-auto max-h-[250px] pr-1 scrollbar-hide">
                {leaves.filter(l => l.status === 'PENDING').map(l => (
                  <div key={l.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center group">
                    <div>
                      <p className="text-[9px] font-black text-slate-800 uppercase leading-none mb-1">{l.type} Leave</p>
                      <p className="text-[7px] text-slate-400 italic truncate w-32">"{l.reason}"</p>
                    </div>
                    <div className="flex gap-1.5">
                        <button onClick={() => openEditModal(l)} className="text-blue-400 p-1 hover:bg-blue-50 rounded"><Edit3 size={12}/></button>
                        <button onClick={() => setLeaves(leaves.filter(x => x.id !== l.id))} className="text-red-400 p-1 hover:bg-red-50 rounded"><Trash2 size={12}/></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* COMPACT MODAL */}
      {showLeaveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-2xl relative">
            <button onClick={() => setShowLeaveModal(false)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500"><X size={20}/></button>
            <h2 className="text-sm font-black uppercase tracking-tighter mb-1 text-[#a34a4a]">{editingId ? 'Modify Request' : 'Select Dates'}</h2>
            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-4">Click dates to select/skip</p>
            
            <div className="grid grid-cols-7 gap-1 bg-slate-50 p-2 rounded-xl border border-slate-100 mb-4">
              {[...Array(daysInMonth)].map((_, i) => {
                const day = i + 1;
                const dStr = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const isSelected = tempSelectedDates.includes(dStr);
                const isPast = new Date(dStr) < today && dStr !== todayStr;
                return (
                  <button 
                    key={day} disabled={isPast} 
                    onClick={() => handleToggleDate(day)}
                    className={`aspect-square rounded-lg text-[9px] font-black transition-all ${isSelected ? 'bg-[#a34a4a] text-white shadow-md' : isPast ? 'text-slate-100' : 'bg-white text-slate-600 border border-transparent hover:border-[#a34a4a]'}`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
            
            <div className="space-y-3">
                <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[10px] font-bold outline-none">
                    <option>Casual</option><option>Medical</option><option>Duty Leave</option>
                </select>
                <textarea value={leaveReason} onChange={(e) => setLeaveReason(e.target.value)} placeholder="Reason for leave..." className="w-full p-3 rounded-xl bg-slate-50 border border-slate-100 text-[10px] font-bold outline-none h-16 resize-none" />
                <button onClick={submitRequest} className="w-full bg-[#a34a4a] text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center justify-center gap-2">
                    <Send size={12}/> {editingId ? 'Update Request' : 'Submit to Admin'}
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceView;