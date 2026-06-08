import React, { useState } from 'react';
import { 
  ArrowLeft, Edit, Trash2, CalendarCheck, 
  Mail, Phone, Briefcase, User, Fingerprint,
  Eye, EyeOff, ShieldCheck, MapPin
} from 'lucide-react';

const EmployeeDetailView = ({ employee, onBack, onViewAttendance, onUpdate, onDelete }) => {
  const [showPassword, setShowPassword] = useState(false);


  // Safeguard: if no employee data exists yet
  if (!employee) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#fcfafa]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#a34a4a] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Loading Profile...</p>
        </div>
      </div>
    );
  }

  const sectionHeaderClass = "flex items-center gap-2 text-[#a34a4a] font-bold text-[10px] uppercase tracking-[0.2em] mb-4 border-b border-slate-50 pb-2";
  const labelClass = "text-[10px] font-bold text-slate-400 uppercase tracking-tight";
  const valueClass = "text-sm font-semibold text-slate-700 mt-0.5";

  return (
    <div className="min-h-screen bg-[#fcfafa] p-4 md:p-6 font-sans antialiased">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation & Top Actions */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-[#a34a4a] transition-colors font-bold text-xs uppercase tracking-widest"
          >
            <ArrowLeft size={18} /> Back to Directory
          </button>
          
          <div className="flex gap-2">
            <button 
              onClick={onUpdate}
              className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold text-[10px] uppercase tracking-wider hover:bg-blue-100 transition-all"
            >
              <Edit size={14} /> Update
            </button>
            <button 
              onClick={() => onDelete(employee.staffId)}
              className="flex items-center gap-2 bg-red-50 text-red-500 px-4 py-2 rounded-xl font-bold text-[10px] uppercase tracking-wider hover:bg-red-100 transition-all"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: Profile Card & System Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-[#a34a4a]"></div>
                <div className="w-24 h-24 bg-slate-100 border-4 border-white shadow-md rounded-full flex items-center justify-center text-3xl font-bold text-[#a34a4a] mx-auto mb-4">
                  {(employee.fullName || employee.name)?.charAt(0) || "S"}
                </div>
                <h2 className="text-xl font-bold text-slate-800 tracking-tight">{employee.fullName || employee.name}</h2>
                <p className="text-[#a34a4a] text-xs font-bold uppercase tracking-widest mt-1">
                  {employee.designation || employee.role || 'Staff Member'}
                </p>
                
                <div className="mt-4 flex flex-col gap-2">
                    <span className="text-[10px] font-mono bg-slate-50 text-slate-500 py-1.5 rounded-lg border border-slate-100">
                      ID: {employee.staffId}
                    </span>
                    <div className={`text-[10px] font-bold py-1 rounded-full ${employee.accountStatus === 'Inactive' ? 'bg-gray-100 text-gray-500' : 'bg-green-50 text-green-600'}`}>
                      ● {employee.accountStatus || 'Active'} Account
                    </div>
                </div>

                <button 
                  onClick={onViewAttendance} 
                  className="w-full mt-6 flex items-center justify-center gap-2 bg-[#a34a4a] text-white py-3 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-red-900/10 hover:bg-[#8e3e3e] transition-all active:scale-95"
                >
                   <CalendarCheck size={16} /> View Attendance
                </button>
            </div>

            <div className="bg-slate-800 rounded-3xl p-5 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5"><ShieldCheck size={80} /></div>
              <h3 className="flex items-center gap-2 font-bold text-[10px] uppercase tracking-[0.2em] mb-4 border-b border-white/10 pb-3">
                <Fingerprint size={16} className="text-[#a34a4a]" /> System Credentials
              </h3>
              <div className="space-y-4 relative z-10">
                <div>
                  <label className="text-[9px] opacity-50 uppercase font-bold">Username / Login ID</label>
                  <p className="text-sm font-medium">{employee.username || 'user.vav'}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] opacity-50 uppercase font-bold">Role Access</label>
                    <p className="text-xs font-bold text-[#a34a4a] uppercase">{employee.rolePermission || 'Teacher'}</p>
                  </div>
                  
                  {/* PASSWORD DISPLAY SECTION */}
                  <div>
                    <label className="text-[9px] opacity-50 uppercase font-bold">Password</label>
                    <div className="flex items-center gap-2 mt-0.5">
                      <p className="text-xs font-mono tracking-wider">
                        {showPassword ? (employee.password || 'vav@123') : '••••••••'}
                      </p>
                      <button 
                        onClick={() => setShowPassword(!showPassword)} 
                        className="text-slate-500 hover:text-white transition-colors"
                        title={showPassword ? "Hide Password" : "Show Password"}
                      >
                        {showPassword ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Detailed Information */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
              <h3 className={sectionHeaderClass}><User size={16}/> Personal & Contact Information</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div><label className={labelClass}>Gender</label><p className={valueClass}>{employee.gender || 'Not Specified'}</p></div>
                <div><label className={labelClass}>Date of Birth</label><p className={valueClass}>{employee.dob || 'N/A'}</p></div>
                <div><label className={labelClass}>Govt ID (Masked)</label><p className={valueClass}>•••• •••• {employee.govId?.slice(-4) || '1234'}</p></div>
                
                <div><label className={labelClass}>Mobile Number</label><p className={valueClass}>{employee.mobile || employee.phone || 'N/A'}</p></div>
                <div className="md:col-span-2"><label className={labelClass}>Email Address</label><p className={valueClass}>{employee.email || 'N/A'}</p></div>
                
                <div className="md:col-span-3">
                  <label className={labelClass}>Resident Address</label>
                  <div className="flex gap-2 items-start mt-0.5 text-slate-700">
                    <MapPin size={14} className="text-slate-300 shrink-0 mt-1" />
                    <p className="text-sm font-semibold">
                      {employee.address ? `${employee.address}, ${employee.city || ''}, ${employee.state || ''} ${employee.pin || ''}` : 'Address not provided'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
              <h3 className={sectionHeaderClass}><Briefcase size={16}/> Academic & Professional Details</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4">
                <div><label className={labelClass}>Designation</label><p className={valueClass}>{employee.designation || employee.role}</p></div>
                <div><label className={labelClass}>Department</label><p className={valueClass}>{employee.department || 'General'}</p></div>
                <div><label className={labelClass}>Joining Date</label><p className={valueClass}>{employee.joiningDate || employee.joined || 'N/A'}</p></div>
                
                <div><label className={labelClass}>Qualification</label><p className={valueClass}>{employee.qualification || 'N/A'}</p></div>
                <div><label className={labelClass}>Subject Handled</label><p className={valueClass}>{employee.subject || 'N/A'}</p></div>
                <div>
                  <label className={labelClass}>Employment Type</label>
                  <p className="mt-1">
                    <span className="bg-blue-50 text-blue-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      {employee.empType || 'Permanent'}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailView;