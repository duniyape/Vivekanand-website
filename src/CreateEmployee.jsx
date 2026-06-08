import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Save, User, Briefcase, Phone, 
  ShieldCheck, Camera, MapPin, Fingerprint, Lock 
} from 'lucide-react';

const CreateEmployee = ({ employee, onBack, onSave }) => {
  const isEdit = !!employee;

  const [formData, setFormData] = useState({
    fullName: employee?.fullName || employee?.name || '',
    gender: employee?.gender || '',
    dob: employee?.dob || '',
    designation: employee?.designation || employee?.role || 'Teacher',
    department: employee?.department || '',
    qualification: employee?.qualification || '',
    subject: employee?.subject || '',
    empType: employee?.empType || 'Permanent',
    joiningDate: employee?.joiningDate || employee?.joined || new Date().toISOString().split('T')[0],
    mobile: employee?.mobile || employee?.phone || '',
    email: employee?.email || '',
    address: employee?.address || '',
    city: employee?.city || '',
    state: employee?.state || '',
    pin: employee?.pin || '',
    govId: employee?.govId || '',
    rolePermission: employee?.rolePermission || 'Teacher',
    accountStatus: employee?.accountStatus || 'Active',
    password: employee?.password || '' // Password field
  });

  const [staffId, setStaffId] = useState(employee?.staffId || 'VAV-AUTO-000');
  const [username, setUsername] = useState(employee?.username || 'user.name');

  useEffect(() => {
    if (!isEdit && formData.fullName) {
      const initials = formData.fullName.substring(0, 3).toUpperCase();
      const random = Math.floor(1000 + Math.random() * 9000);
      setStaffId(`VAV-${initials}-${random}`);
      setUsername(formData.fullName.toLowerCase().replace(/\s+/g, '.'));
    }
  }, [formData.fullName, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const inputClass = "w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-[#a34a4a]/10 focus:border-[#a34a4a] outline-none transition-all text-xs text-slate-700 font-medium";
  const labelClass = "block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 ml-1";

  return (
    <div className="min-h-screen bg-[#fcfafa] p-4 md:p-6 font-sans antialiased">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-[#a34a4a] transition-colors font-bold text-xs uppercase tracking-widest"
          >
            <ArrowLeft size={18} /> Cancel
          </button>
          <div className="text-center">
            <h2 className="text-lg font-bold text-slate-800 tracking-tight">
              {isEdit ? 'Update Profile' : 'Staff Registration'}
            </h2>
            <p className="text-[10px] text-slate-400 font-medium">
              {isEdit ? `Editing ${staffId}` : 'Create a new official employee profile'}
            </p>
          </div>
          <button 
            onClick={() => onSave({ ...formData, staffId, username })}
            className="flex items-center gap-2 bg-[#a34a4a] text-white px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-red-900/20 hover:scale-105 transition-transform"
          >
            <Save size={16} /> {isEdit ? 'Save Changes' : 'Finalize & Save'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* A. Basic Personal Information */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <h3 className="flex items-center gap-2 text-[#a34a4a] font-bold text-[11px] uppercase tracking-[0.2em] mb-5 border-b border-slate-50 pb-3">
                <User size={16} /> A. Basic Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={labelClass}>Full Name (Official)</label>
                  <input name="fullName" type="text" className={inputClass} placeholder="e.g. Rahul Sharma" value={formData.fullName} onChange={handleChange} />
                </div>
                <div>
                  <label className={labelClass}>Gender</label>
                  <select name="gender" className={inputClass} value={formData.gender} onChange={handleChange}>
                    <option value="">Select Gender</option>
                    <option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Date of Birth</label>
                  <input name="dob" type="date" className={inputClass} value={formData.dob} onChange={handleChange} />
                </div>
              </div>
            </div>

            {/* B. Professional Details */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <h3 className="flex items-center gap-2 text-[#a34a4a] font-bold text-[11px] uppercase tracking-[0.2em] mb-5 border-b border-slate-50 pb-3">
                <Briefcase size={16} /> B. Professional Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Designation</label>
                  <select name="designation" className={inputClass} value={formData.designation} onChange={handleChange}>
                    <option>Teacher</option><option>Principal</option><option>Clerk</option><option>Librarian</option><option>Accountant</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Department</label>
                  <input name="department" type="text" className={inputClass} placeholder="e.g. Science" value={formData.department} onChange={handleChange} />
                </div>
                <div>
                  <label className={labelClass}>Qualification</label>
                  <input name="qualification" type="text" className={inputClass} placeholder="e.g. B.Ed, M.Tech" value={formData.qualification} onChange={handleChange} />
                </div>
                <div>
                  <label className={labelClass}>Subject Handled</label>
                  <input name="subject" type="text" className={inputClass} placeholder="Main Subject" value={formData.subject} onChange={handleChange} />
                </div>
                <div>
                  <label className={labelClass}>Employment Type</label>
                  <select name="empType" className={inputClass} value={formData.empType} onChange={handleChange}>
                    <option>Permanent</option><option>Contract</option><option>Guest</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Joining Date</label>
                  <input name="joiningDate" type="date" className={inputClass} value={formData.joiningDate} onChange={handleChange} />
                </div>
              </div>
            </div>

            {/* C. Contact Information */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <h3 className="flex items-center gap-2 text-[#a34a4a] font-bold text-[11px] uppercase tracking-[0.2em] mb-5 border-b border-slate-50 pb-3">
                <Phone size={16} /> C. Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input name="mobile" type="text" className={inputClass} placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} />
                <input name="email" type="email" className={inputClass} placeholder="Email ID" value={formData.email} onChange={handleChange} />
                <div className="md:col-span-2">
                  <textarea name="address" className={`${inputClass} h-16`} placeholder="Full Address" value={formData.address} onChange={handleChange}></textarea>
                </div>
                <div className="grid grid-cols-3 gap-2 md:col-span-2">
                   <input name="city" type="text" className={inputClass} placeholder="City" value={formData.city} onChange={handleChange} />
                   <input name="state" type="text" className={inputClass} placeholder="State" value={formData.state} onChange={handleChange} />
                   <input name="pin" type="text" className={inputClass} placeholder="PIN" value={formData.pin} onChange={handleChange} />
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            
            {/* D. Photo & Identity */}
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm text-center">
              <h3 className="text-left text-[#a34a4a] font-bold text-[11px] uppercase tracking-[0.2em] mb-5 border-b border-slate-50 pb-3">
                D. Identity
              </h3>
              <div className="relative w-24 h-24 mx-auto mb-4 group cursor-pointer">
                <div className="w-full h-full rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 group-hover:border-[#a34a4a] transition-colors">
                  <Camera size={24} />
                  <span className="text-[8px] mt-1 font-bold">UPLOAD PHOTO</span>
                </div>
              </div>
              <input name="govId" type="text" className={inputClass} placeholder="Aadhaar / PAN Number" value={formData.govId} onChange={handleChange} />
            </div>

            {/* E. System Login Card (The Glassmorphism UI) */}
            <div className="bg-[#a34a4a] rounded-2xl p-5 text-white shadow-xl shadow-red-900/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck size={80} />
              </div>
              
              <h3 className="flex items-center gap-2 font-bold text-[11px] uppercase tracking-[0.2em] mb-4 border-b border-white/20 pb-3">
                <Fingerprint size={16} /> E. System & Login
              </h3>
              
              <div className="space-y-4 relative z-10">
                <div>
                  <label className="text-[9px] font-bold opacity-70 uppercase">Staff ID (Auto)</label>
                  <p className="font-mono text-sm font-bold tracking-wider bg-black/20 p-2 rounded-lg mt-1">{staffId}</p>
                </div>
                
                <div>
                    <label className="text-[9px] font-bold opacity-70 uppercase">System Username</label>
                    <p className="text-[11px] font-medium mt-1 truncate italic">{username}</p>
                </div>

                {/* PASSWORD CREATION FIELD */}
                <div>
                  <label className="text-[9px] font-bold opacity-70 uppercase mb-1 block">Set Password</label>
                  <div className="relative">
                    <input 
                      name="password" 
                      type="text" 
                      placeholder="e.g. VAV@2026"
                      className="w-full bg-white/10 border border-white/20 rounded-lg p-2 text-xs outline-none focus:bg-white/20 placeholder:text-white/30" 
                      value={formData.password} 
                      onChange={handleChange} 
                    />
                    <Lock size={12} className="absolute right-2 top-2.5 opacity-40" />
                  </div>
                  <p className="text-[7px] mt-1 opacity-50 italic">* This will be used for system login</p>
                </div>

                <hr className="border-white/10" />

                <div>
                  <label className="text-[9px] font-bold opacity-70 uppercase mb-1 block">Account Status</label>
                  <select name="accountStatus" className="w-full bg-white/10 border border-white/20 rounded-lg p-2 text-xs outline-none focus:bg-white/20" value={formData.accountStatus} onChange={handleChange}>
                    <option className="text-black">Active</option>
                    <option className="text-black">Inactive</option>
                  </select>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateEmployee;