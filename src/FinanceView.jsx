import React, { useState, useEffect, useMemo } from 'react';
import { 
  IndianRupee, Settings, User, X, Plus, CheckCircle, 
  Calendar, Filter, Search, ArrowUpRight, ArrowDownLeft, 
  Clock, Download, MoreHorizontal, XCircle, AlertCircle
} from 'lucide-react';

const FinanceView = ({ onBack }) => {
  const leftVine = "/left.jpeg"; 
  const middleVivekananda = "/middle.jpeg";
  const rightVine = "/right.jpeg";

  const [isAdmin, setIsAdmin] = useState(true);
  const [selectedStaffId, setSelectedStaffId] = useState('VAV-101');
  const [showRequestModal, setShowRequestModal] = useState(false);
  
  const [filterName, setFilterName] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const [reqAmount, setReqAmount] = useState('');
  const [reqCategory, setReqCategory] = useState('Salary Advance');
  const [reqNote, setReqNote] = useState('');

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('vav_finance_list');
    return saved ? JSON.parse(saved) : [
      { id: 1, staffId: 'VAV-101', staffName: 'Rahul Sharma', amount: '5000', category: 'Salary Advance', note: 'Family emergency', date: '2026-01-20', status: 'APPROVED' },
      { id: 2, staffId: 'VAV-102', staffName: 'Priya Patel', amount: '1200', category: 'Lab Supplies', note: 'Beakers', date: '2026-01-22', status: 'PENDING' }
    ];
  });

  // --- NEW: Calculate Statistics ---
  const stats = useMemo(() => {
    const pending = transactions.filter(t => t.status === 'PENDING').length;
    const totalDisbursed = transactions
      .filter(t => t.status === 'APPROVED')
      .reduce((sum, t) => sum + Number(t.amount), 0);
    return { pending, totalDisbursed };
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('vav_finance_list', JSON.stringify(transactions));
  }, [transactions]);

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!reqAmount || !reqNote) return;

    const newRequest = {
      id: Date.now(),
      staffId: selectedStaffId,
      staffName: "Current User", 
      amount: reqAmount,
      category: reqCategory,
      note: reqNote,
      date: new Date().toISOString().split('T')[0],
      status: 'PENDING'
    };

    setTransactions([newRequest, ...transactions]);
    setReqAmount('');
    setReqNote('');
    setShowRequestModal(false);
  };

  const updateStatus = (id, newStatus) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesName = t.staffName.toLowerCase().includes(filterName.toLowerCase());
      const matchesStatus = filterStatus === 'ALL' || t.status === filterStatus;
      const tDate = new Date(t.date);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      const matchesDate = (!start || tDate >= start) && (!end || tDate <= end);
      return matchesName && matchesStatus && matchesDate;
    });
  }, [transactions, filterName, filterStatus, startDate, endDate]);

  return (
    <div className="w-[100%] min-h-screen bg-[#fafbfc] text-slate-900 font-sans antialiased pb-6">
      
      {/* TOP NAV */}
      <nav className="w-[100%] bg-white border-b border-slate-200 px-4 py-2 sticky top-0 z-50 shadow-sm">
        <div className="w-[98%] mx-auto flex items-center justify-between">
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button onClick={() => setIsAdmin(true)} className={`px-3 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${isAdmin ? 'bg-white text-[#a34a4a] shadow-sm' : 'text-slate-500'}`}>Admin</button>
            <button onClick={() => setIsAdmin(false)} className={`px-3 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${!isAdmin ? 'bg-white text-[#a34a4a] shadow-sm' : 'text-slate-500'}`}>Staff</button>
          </div>
          <button onClick={onBack} className="text-[9px] font-bold uppercase text-slate-400 hover:text-slate-600">Close Panel</button>
        </div>
      </nav>

      {/* HEADER */}
      <header className="w-[100%] py-4 flex flex-col items-center">
        <div className="flex items-center gap-4">
          <img src={leftVine} alt="" className="w-10 opacity-20" />
          <div className="w-12 h-12 rounded-full border border-[#a34a4a]/30 p-0.5 bg-white flex items-center justify-center shadow-sm">
            <img src={middleVivekananda} alt="" className="w-full h-full rounded-full object-cover" />
          </div>
          <img src={rightVine} alt="" className="w-10 opacity-20" />
        </div>
        <h1 className="text-sm font-black text-slate-800 uppercase mt-2 tracking-widest">Treasury Management</h1>
      </header>

      {/* --- NEW: STATISTICS STRIP (ADMIN ONLY) --- */}
      {isAdmin && (
        <div className="w-[98%] mx-auto grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex items-center gap-3">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <IndianRupee size={16} />
            </div>
            <div>
              <p className="text-[8px] font-black text-slate-400 uppercase leading-none">Total Disbursed</p>
              <p className="text-sm font-black text-slate-800 mt-1">₹{stats.totalDisbursed.toLocaleString()}</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex items-center gap-3">
            <div className={`p-2 rounded-lg ${stats.pending > 0 ? 'bg-orange-50 text-orange-600' : 'bg-slate-50 text-slate-400'}`}>
              <AlertCircle size={16} />
            </div>
            <div>
              <p className="text-[8px] font-black text-slate-400 uppercase leading-none">Pending Requests</p>
              <p className={`text-sm font-black mt-1 ${stats.pending > 0 ? 'text-orange-600' : 'text-slate-800'}`}>
                {stats.pending} {stats.pending === 1 ? 'Entry' : 'Entries'}
              </p>
            </div>
          </div>
        </div>
      )}

      <main className="w-[98%] mx-auto grid grid-cols-12 gap-4 mt-2">
        {/* SIDEBAR */}
        <div className="col-span-12 lg:col-span-3 space-y-3">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <h3 className="text-[10px] font-black uppercase text-slate-400 mb-4 flex items-center gap-2"><Filter size={12} /> Search Audit</h3>
            <div className="space-y-3">
              <input type="text" placeholder="Staff Name..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-[10px] outline-none focus:border-[#a34a4a]" value={filterName} onChange={e => setFilterName(e.target.value)} />
              <div className="grid grid-cols-2 gap-2">
                <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-[9px]" value={startDate} onChange={e => setStartDate(e.target.value)} />
                <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-[9px]" value={endDate} onChange={e => setEndDate(e.target.value)} />
              </div>
            </div>
          </div>
          {!isAdmin && (
            <button onClick={() => setShowRequestModal(true)} className="w-full bg-[#a34a4a] text-white py-3 rounded-xl text-[10px] font-bold uppercase shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95">
              <Plus size={14} /> New Request
            </button>
          )}
        </div>

        {/* DATA TABLE */}
        <div className="col-span-12 lg:col-span-9 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[9px] font-black uppercase text-slate-400 border-b">
                <th className="px-4 py-3">Staff Member</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3 text-right">Amount</th>
                <th className="px-4 py-3 text-center">Status</th>
                {isAdmin && <th className="px-4 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredTransactions.map(t => (
                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <p className="text-[10px] font-black text-slate-800">{t.staffName}</p>
                    <p className="text-[8px] text-slate-400 italic font-medium">"{t.note}"</p>
                  </td>
                  <td className="px-4 py-3 text-[9px] font-bold text-slate-500">{t.category}</td>
                  <td className="px-4 py-3 text-[9px] font-bold text-slate-500">{t.date}</td>
                  <td className="px-4 py-3 text-[11px] font-black text-right text-slate-900">₹{t.amount}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded-full ${
                        t.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600' : 
                        t.status === 'REJECTED' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3 text-right">
                      {t.status === 'PENDING' ? (
                        <div className="flex justify-end gap-1.5">
                          <button 
                            onClick={() => updateStatus(t.id, 'APPROVED')} 
                            className="p-1.5 bg-emerald-50 text-emerald-600 rounded-md hover:bg-emerald-100 transition-colors"
                            title="Approve"
                          >
                            <CheckCircle size={12}/>
                          </button>
                          <button 
                            onClick={() => updateStatus(t.id, 'REJECTED')} 
                            className="p-1.5 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors"
                            title="Reject"
                          >
                            <XCircle size={12}/>
                          </button>
                        </div>
                      ) : (
                        <span className="text-[8px] font-bold text-slate-300 uppercase">Processed</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTransactions.length === 0 && (
            <div className="p-10 text-center text-[10px] font-bold text-slate-300 uppercase tracking-widest">No matching records</div>
          )}
        </div>
      </main>

      {/* MODAL (unchanged) */}
      {showRequestModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-[320px] rounded-2xl shadow-2xl p-6 border border-slate-200">
            <h2 className="text-[11px] font-black uppercase text-slate-800 mb-4 border-b pb-2">New Request</h2>
            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label className="text-[8px] font-black uppercase text-slate-400">Amount (₹)</label>
                <input type="number" required className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-black outline-none" value={reqAmount} onChange={e => setReqAmount(e.target.value)} />
              </div>
              <div>
                <label className="text-[8px] font-black uppercase text-slate-400">Category</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[10px] font-bold uppercase" value={reqCategory} onChange={e => setReqCategory(e.target.value)}>
                  <option>Salary Advance</option>
                  <option>Equipment</option>
                  <option>Travel</option>
                </select>
              </div>
              <div>
                <label className="text-[8px] font-black uppercase text-slate-400">Purpose / Note</label>
                <textarea required placeholder="Enter reason here..." className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[10px] font-bold outline-none h-20 resize-none" value={reqNote} onChange={e => setReqNote(e.target.value)} />
              </div>
              <button type="submit" className="w-full bg-[#a34a4a] text-white py-2.5 rounded-lg text-[10px] font-black uppercase shadow-lg transition-transform active:scale-95">Submit Request</button>
              <button type="button" onClick={() => setShowRequestModal(false)} className="w-full text-[9px] font-bold uppercase text-slate-400 mt-1">Cancel</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinanceView;