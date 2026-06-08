import React from 'react';

const Contactus = () => {
  return (
    <div className="w-full min-h-screen bg-gray-50 py-10 px-4 md:px-8 font-sans antialiased text-slate-700">
      <div className="max-w-[1920px] mx-auto space-y-8">
        
        {/* Main Contact Card */}
        <div className="w-full bg-white shadow-md border border-gray-100 rounded-lg p-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">📞</span>
            <h1 className="text-3xl font-bold text-[#0b437a]">Contact Information</h1>
          </div>
          <div className="w-full h-[3px] bg-[#f1c40f] mb-8"></div>
          
          <div className="space-y-6">
            <div className="flex flex-col items-center">
              <span className="text-pink-600 text-sm font-bold flex items-center gap-1">
                📍 Location:
              </span>
              <p className="text-gray-600 mt-1">
                Vivekanand Kanya Mahavidhyalaya, Gram - Khursura, Tehsil - Kevalari, Seoni, MP
              </p>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-pink-600 text-sm font-bold flex items-center gap-1">
                📞 Phone: <span className="text-gray-600 font-normal">07694-796317</span>
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-pink-600 text-sm font-bold flex items-center gap-1 italic">
                ✉️ Email: <span className="text-blue-600 font-normal lowercase">college@vivekanand.co.in</span>
              </span>
            </div>
          </div>
        </div>

        {/* Department-wise Contacts Card */}
        <div className="w-full bg-white shadow-md border border-gray-100 rounded-lg p-10 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-2xl">🏫</span>
            <h2 className="text-3xl font-bold text-[#0b437a]">Department-wise Contacts</h2>
          </div>
          <div className="w-full h-[3px] bg-[#f1c40f] mb-10"></div>
          
          {/* Grid for Departments */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* B.Sc. Department */}
            <div className="bg-[#eff6ff] rounded-xl p-6 border border-blue-100 shadow-sm transition-transform hover:scale-105">
              <h3 className="text-[#0b437a] font-bold text-lg mb-4">B.Sc. Department</h3>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-center gap-2">
                  <span className="text-pink-600">📞</span> +91 94246 33628
                </p>
                <p className="flex items-center justify-center gap-2 text-blue-600 italic">
                  <span className="text-pink-600">✉️</span> bsc@vivekanand.co.in
                </p>
              </div>
            </div>

            {/* B.A. Department */}
            <div className="bg-[#eff6ff] rounded-xl p-6 border border-blue-100 shadow-sm transition-transform hover:scale-105">
              <h3 className="text-[#0b437a] font-bold text-lg mb-4">B.A. Department</h3>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-center gap-2">
                  <span className="text-pink-600">📞</span> +91 62603 56001
                </p>
                <p className="flex items-center justify-center gap-2 text-blue-600 italic">
                  <span className="text-pink-600">✉️</span> ba@vivekanand.co.in
                </p>
              </div>
            </div>

            {/* ITI Department */}
            <div className="bg-[#eff6ff] rounded-xl p-6 border border-blue-100 shadow-sm transition-transform hover:scale-105">
              <h3 className="text-[#0b437a] font-bold text-lg mb-4">ITI Department</h3>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-center gap-2">
                  <span className="text-pink-600">📞</span> +91 96175 37861
                </p>
                <p className="flex items-center justify-center gap-2 text-blue-600 italic">
                  <span className="text-pink-600">✉️</span> iti@vivekanand.co.in
                </p>
              </div>
            </div>

            {/* D.El.Ed. Department */}
            <div className="bg-[#eff6ff] rounded-xl p-6 border border-blue-100 shadow-sm transition-transform hover:scale-105">
              <h3 className="text-[#0b437a] font-bold text-lg mb-4">D.El.Ed. Department</h3>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-center gap-2">
                  <span className="text-pink-600">📞</span> +91 97528 35277
                </p>
                <p className="flex items-center justify-center gap-2 text-blue-600 italic">
                  <span className="text-pink-600">✉️</span> deled@vivekanand.co.in
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contactus;