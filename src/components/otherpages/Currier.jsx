import React from 'react';

const Currier = () => {
  const vacancyData = [
    { id: 1, subject: 'Physics', posts: 1, qualification: 'M.Sc. B.Ed. / M.Ed.', experience: '1 Year' },
    { id: 2, subject: 'Chemistry', posts: 1, qualification: 'M.Sc. B.Ed. / M.Ed.', experience: '1 Year' },
    { id: 3, subject: 'Biology', posts: 1, qualification: 'M.Sc. B.Ed. / M.Ed.', experience: '1 Year' },
    { id: 4, subject: 'Mathematics', posts: 1, qualification: 'M.Sc. B.Ed. / M.Ed.', experience: '1 Year' },
    { id: 5, subject: 'Sociology', posts: 1, qualification: 'M.A. B.Ed. / M.Ed.', experience: '1 Year' },
    { id: 6, subject: 'Geography', posts: 1, qualification: 'M.A. B.Ed. / M.Ed.', experience: '1 Year' },
    { id: 7, subject: 'Electrician', posts: 1, qualification: 'Polytechnic / ITI', experience: '1 Year' },
    { id: 8, subject: 'Fitter', posts: 1, qualification: 'Polytechnic / B.E. / Mechanical / ITI', experience: '1 Year' },
    { id: 9, subject: 'Data Entry Operator', posts: 1, qualification: 'D.C.A / P.G.D.C.A', experience: '1 Year' },
    { id: 10, subject: 'Peon / Watchman', posts: 2, qualification: '8th / 10th Pass', experience: '1 Year' },
  ];

  return (
    <div className="w-full min-h-screen bg-[#fcfcfc] font-sans antialiased text-gray-800">
      {/* Slim Header */}
      <header className="w-full bg-white border-b border-gray-100 py-4 px-8 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1800px] mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img 
              src="https://i.pinimg.com/736x/08/0f/4e/080f4ebb8e86886bae38148c7efdfb83.jpg" 
              className="w-10 h-10 rounded-full border border-yellow-500 object-cover" 
              alt="Logo"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-lg font-bold text-blue-900 leading-none">Vivekanand Kanya Mahavidhyalaya</h1>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1 font-semibold">Vacancy Details 2025-26</p>
            </div>
          </div>
          <button className="text-xs font-bold bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition-all shadow-sm">
            APPLY NOW
          </button>
        </div>
      </header>

      <main className="w-full p-6 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          
          {/* Main Table Section - Small Font, High Density */}
          <div className="xl:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-100">
                <h2 className="text-xs font-black text-gray-500 uppercase tracking-tighter">Current Academic Openings</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-white border-b border-gray-100">
                      <th className="px-4 py-3 text-[11px] font-bold text-blue-900 uppercase">S.No.</th>
                      <th className="px-4 py-3 text-[11px] font-bold text-blue-900 uppercase">Subject</th>
                      <th className="px-4 py-3 text-[11px] font-bold text-blue-900 uppercase text-center">Posts</th>
                      <th className="px-4 py-3 text-[11px] font-bold text-blue-900 uppercase">Qualification</th>
                      <th className="px-4 py-3 text-[11px] font-bold text-blue-900 uppercase">Exp.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {vacancyData.map((item) => (
                      <tr key={item.id} className="hover:bg-blue-50/30 transition-all group">
                        <td className="px-4 py-2.5 text-[11px] text-gray-400 font-medium">{item.id}</td>
                        <td className="px-4 py-2.5 text-xs font-bold text-gray-700 group-hover:text-blue-700">{item.subject}</td>
                        <td className="px-4 py-2.5 text-center">
                          <span className="text-[10px] font-black bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded border border-yellow-100">
                            {item.posts}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-[11px] text-gray-500 leading-tight">{item.qualification}</td>
                        <td className="px-4 py-2.5 text-[11px] font-bold text-gray-400">{item.experience}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Side Card - Modern Instagram Style */}
          <div className="xl:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-purple-600 p-[1.5px]">
                  <div className="w-full h-full rounded-full bg-white p-0.5">
                    <img 
                      src="https://i.pinimg.com/736x/08/0f/4e/080f4ebb8e86886bae38148c7efdfb83.jpg" 
                      className="w-full h-full rounded-full object-cover" 
                      alt="Profile"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <span className="text-[11px] font-bold text-gray-800">vivekanand.mah...</span>
              </div>
              
              <div className="rounded-md overflow-hidden border border-gray-100 bg-gray-50 group">
                <img 
                  src="https://i.pinimg.com/736x/6a/16/35/6a1635881566335594903e114278b216.jpg" 
                  className="w-full aspect-square object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" 
                  alt="Poster"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="mt-3">
                <div className="flex gap-3 text-gray-700 mb-2">
                  <span className="text-xs">❤ 207</span>
                  <span className="text-xs">💬 12</span>
                </div>
                <p className="text-[11px] leading-relaxed text-gray-500">
                  <span className="font-bold text-gray-800">New Openings!</span> Official vacancy announcement for session 2025-26. Visit office to apply.
                </p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Currier;