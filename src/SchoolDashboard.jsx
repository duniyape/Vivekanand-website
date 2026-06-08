import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { Users, Landmark, GraduationCap, ChevronRight } from 'lucide-react';

const SchoolDashboard = () => {
  const navigate = useNavigate(); // Initialize the navigate function

  const leftVine = "/left.jpeg"; 
  const middleVivekananda = "/middle.jpeg";
  const rightVine = "/right.jpeg";

  const menuItems = [
    { 
      id: 'Employee Management', 
      path: '/management', // Added the route path
      icon: <Users size={24}/>, 
      description: 'Staff records, payroll, and attendance.',
      theme: 'red'
    },
    { 
      id: 'Finance Management', 
      path: '/finance', // Placeholder path
      icon: <Landmark size={24}/>, 
      description: 'Fee collection, expenses, and reports.',
      theme: 'orange'
    },
    { 
      id: 'Student Management', 
      path: '/students', // Placeholder path
      icon: <GraduationCap size={24}/>, 
      description: 'Admissions, grades, and profiles.',
      theme: 'maroon'
    },
  ];

  const getThemeClasses = (theme) => {
    const colors = {
      red: { bg: 'bg-red-50', text: 'text-red-700', groupHoverBorder: 'group-hover:border-red-200', glow: 'group-hover:shadow-red-100/50' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-700', groupHoverBorder: 'group-hover:border-orange-200', glow: 'group-hover:shadow-orange-100/50' },
      maroon: { bg: 'bg-[#a34a4a]/5', text: 'text-[#a34a4a]', groupHoverBorder: 'group-hover:border-[#a34a4a]/20', glow: 'group-hover:shadow-[#a34a4a]/10' },
    };
    return colors[theme];
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-[#faf7f7] to-[#f4eeee] font-sans antialiased text-slate-900">
      <header className="pt-10 pb-6 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-center">
          <div className="flex-1 flex justify-end">
            <img src={leftVine} alt="" className="h-16 md:h-20 object-contain opacity-90" />
          </div>
          <div className="px-4 md:px-6">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-2 border-[#a34a4a] overflow-hidden shadow-md bg-white">
              <img src={middleVivekananda} alt="Vivekananda" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="flex-1 flex justify-start">
            <img src={rightVine} alt="" className="h-16 md:h-20 object-contain opacity-90" />
          </div>
        </div>
        <div className="text-center mt-6">
          <h1 className="text-[10px] md:text-xs font-bold tracking-[0.5em] uppercase text-[#a34a4a] opacity-80">
            Vivekanand Adhyak Vidyalaya
          </h1>
          <div className="mt-2 h-[1px] w-8 bg-[#a34a4a]/20 mx-auto"></div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuItems.map((item) => {
            const theme = getThemeClasses(item.theme);
            return (
              <div
                key={item.id}
                onClick={() => navigate(item.path)} // Changed to navigate by path
                className={`group relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:bg-white cursor-pointer ${theme.groupHoverBorder} ${theme.glow}`}
              >
                <div className="flex flex-col gap-4">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${theme.bg} ${theme.text}`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-md font-semibold text-slate-800 tracking-tight">{item.id}</h3>
                    <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">{item.description}</p>
                  </div>
                </div>
                <div className={`absolute bottom-6 right-6 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 ${theme.text}`}>
                  <ChevronRight size={18} />
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default SchoolDashboard;