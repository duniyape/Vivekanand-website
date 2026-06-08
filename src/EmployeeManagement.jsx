import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import for routing
import { 
  Search, UserPlus, Eye, CheckCircle, XCircle, 
  Phone, Mail, ArrowLeft, Calendar
} from 'lucide-react';

const EmployeeManagement = ({ employees = [], onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate(); // Hook for navigation
  
  // Local state for Leave Requests (Simulated Desk)
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 101, empName: "Arjun Sharma", reason: "Medical Emergency", from: "22/01", to: "25/01" },
    { id: 102, empName: "Rajesh Kumar", reason: "Sister's Wedding", from: "05/02", to: "10/02" },
  ]);

  const handleApproveLeave = (id, name) => {
    setLeaveRequests(prev => prev.filter(req => req.id !== id));
    alert(`Approved leave for ${name}`);
  };

  const handleRejectLeave = (id, name) => {
    setLeaveRequests(prev => prev.filter(req => req.id !== id));
    alert(`Rejected leave request from ${name}`);
  };

  // Image paths for consistent branding
  const leftVine = "/left.jpeg"; 
  const middleVivekananda = "/middle.jpeg";
  const rightVine = "/right.jpeg";

  return (
    <div className="min-h-screen bg-[#faf7f7] font-sans antialiased text-slate-900 pb-4">
      
      {/* --- HEADER --- */}
      <header className="pt-3 pb-3 px-4 flex items-center justify-between max-w-7xl mx-auto">
        <button 
          onClick={() => navigate('/')} 
          className="text-[#a34a4a] flex items-center gap-1 text-[9px] font-black uppercase hover:opacity-80 transition-opacity"
        >
          <ArrowLeft size={12} /> Back
        </button>
        <div className="flex items-center gap-3">
          <img src={leftVine} alt="" className="h-10 opacity-60" />
          <div className="w-12 h-12 rounded-full border-2 border-[#a34a4a] overflow-hidden bg-white shadow-sm">
            <img src={middleVivekananda} alt="Vivekananda" className="w-full h-full object-cover" />
          </div>
          <img src={rightVine} alt="" className="h-10 opacity-60" />
        </div>
        <div className="w-12"></div>
      </header>

      <main className="max-w-7xl mx-auto px-4 grid grid-cols-12 gap-4">
        
        {/* --- LEFT SECTION: Directory List --- */}
        <div className="col-span-12 lg:col-span-9">
          <div className="flex justify-between items-center mb-2 bg-white p-1.5 rounded-xl border border-slate-200 shadow-sm">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
              <input 
                type="text" 
                placeholder="Search by name, ID or subject..." 
                className="w-full pl-8 pr-3 py-1 rounded-lg bg-slate-50 text-[10px] outline-none focus:ring-1 focus:ring-[#a34a4a]/20 transition-all"
                onChange={(e) => setSearchQuery(e.target.value)}
                value={searchQuery}
              />
            </div>
            <button 
              onClick={() => navigate('/management/create')} 
              className="bg-[#a34a4a] text-white px-3 py-1.5 rounded-lg flex items-center gap-2 font-bold text-[9px] uppercase tracking-wider hover:bg-[#8e3e3e] transition-colors shadow-sm"
            >
              <UserPlus size={12} /> Add New Staff
            </button>
          </div>

          {/* List Headers */}
          <div className="grid grid-cols-12 px-3 py-1.5 text-[8px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 bg-slate-50/50 rounded-t-lg">
            <div className="col-span-3">Staff Details & Subject</div>
            <div className="col-span-2">Position Role</div>
            <div className="col-span-3">Official Email</div>
            <div className="col-span-3">Contact No.</div>
            <div className="col-span-1 text-right">Profile</div>
          </div>

          <div className="mt-1 space-y-1 max-h-[75vh] overflow-y-auto pr-1">
            {employees.length === 0 ? (
                <div className="bg-white p-10 text-center rounded-lg border border-dashed border-slate-200 text-slate-400 text-xs italic">
                    No staff records found. Click "Add New Staff" to begin.
                </div>
            ) : (
                employees.filter(emp => 
                  (emp.fullName || emp.name)?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  emp.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  emp.staffId?.toLowerCase().includes(searchQuery.toLowerCase())
                ).map((emp) => (
                  <div key={emp.staffId} className="bg-white border border-slate-100 px-3 py-1.5 rounded-lg hover:border-[#a34a4a]/30 hover:shadow-sm transition-all grid grid-cols-12 items-center group">
                    <div className="col-span-3 flex items-center gap-2">
                      <div className="w-7 h-7 rounded-md bg-[#a34a4a]/5 flex items-center justify-center text-[#a34a4a] text-[10px] font-black group-hover:bg-[#a34a4a] group-hover:text-white transition-colors">
                        {(emp.fullName || emp.name)?.charAt(0) || 'S'}
                      </div>
                      <div className="truncate">
                        <p className="text-[10px] font-bold text-slate-800 leading-none truncate">{emp.fullName || emp.name}</p>
                        <p className="text-[8px] text-[#a34a4a] font-bold uppercase mt-0.5 truncate">{emp.subject || 'General'}</p>
                      </div>
                    </div>
                    <div className="col-span-2 text-[9px] font-bold text-slate-500 uppercase tracking-tight">
                        {emp.designation || emp.role}
                    </div>
                    <div className="col-span-3 text-[9px] text-slate-500 truncate flex items-center gap-1 font-medium">
                        <Mail size={10} className="text-slate-300 shrink-0"/> {emp.email || 'N/A'}
                    </div>
                    <div className="col-span-3 text-[9px] text-slate-600 font-bold flex items-center gap-1">
                        <Phone size={10} className="text-slate-300 shrink-0"/> {emp.mobile || emp.phone || 'N/A'}
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button 
                        onClick={() => navigate(`/management/details/${emp.staffId}`)}
                        className="p-1.5 bg-slate-50 text-slate-400 rounded hover:bg-[#a34a4a] hover:text-white transition-all"
                      >
                        <Eye size={12} />
                      </button>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* --- RIGHT SECTION: Leave Panel --- */}
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden sticky top-4">
            <div className="bg-[#a34a4a] px-3 py-2 flex items-center justify-between">
              <h3 className="text-white font-bold text-[9px] uppercase tracking-widest flex items-center gap-1">
                <CheckCircle size={10}/> Leave Desk
              </h3>
              <span className="bg-white/20 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">{leaveRequests.length}</span>
            </div>

            <div className="p-2 space-y-2 max-h-[70vh] overflow-y-auto">
              {leaveRequests.map((req) => (
                <div key={req.id} className="bg-slate-50/80 p-2 rounded-lg border border-slate-100 hover:border-[#a34a4a]/20 transition-all">
                  <div className="flex justify-between items-start mb-1.5">
                    <p className="text-[10px] font-black text-slate-800 uppercase leading-tight truncate">{req.empName}</p>
                    <span className="text-[7px] text-white bg-orange-400 px-1 rounded-sm font-bold uppercase tracking-tight">WAITING</span>
                  </div>
                  <div className="bg-white p-1.5 rounded border border-slate-50 mb-2">
                     <p className="text-[8px] text-[#a34a4a] font-bold uppercase mb-0.5 truncate">{req.reason}</p>
                     <div className="flex items-center gap-1 text-[8px] text-slate-500 font-medium">
                       <Calendar size={8} className="text-slate-300" /> {req.from} - {req.to}
                     </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => handleApproveLeave(req.id, req.empName)} className="flex-1 py-1 bg-[#a34a4a] text-white rounded-md text-[8px] font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-1">
                      <CheckCircle size={8}/> APPROVE
                    </button>
                    <button onClick={() => handleRejectLeave(req.id, req.empName)} className="px-2 py-1 bg-white border border-slate-200 text-slate-400 rounded-md hover:text-red-500 transition-all">
                      <XCircle size={10} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default EmployeeManagement;