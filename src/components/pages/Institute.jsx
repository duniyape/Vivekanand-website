import React from 'react';
import school from '../../assets/school.png'
/**
 * Enhanced SVG component to replicate the Institute Logo
 * Uses more refined paths and gradients for a premium feel
 */
const InstituteLogo = () => (
  <div className="relative w-20 h-20 mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 ease-out">
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
      <defs>
        <radialGradient id="logoGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </radialGradient>
      </defs>
      
      {/* Outer decorative ring */}
      <circle cx="50" cy="50" r="46" fill="none" stroke="#B45309" strokeWidth="0.5" strokeDasharray="1 2" className="opacity-40" />
      <circle cx="50" cy="50" r="42" fill="url(#logoGrad)" stroke="#92400E" strokeWidth="0.5" strokeOpacity="0.2" />
      
      {/* Inner emblem circles */}
      <circle cx="50" cy="50" r="30" fill="#92400E" fillOpacity="0.05" />
      <circle cx="50" cy="50" r="26" fill="white" />
      
      {/* Central Figure - Stylized paths */}
      <g transform="translate(34, 30) scale(0.35)">
        <path d="M45 10 C35 10 30 20 30 30 C30 40 35 45 45 45 C55 45 60 40 60 30 C60 20 55 10 45 10 Z" fill="#78350F" />
        <path d="M15 85 C15 65 25 55 45 55 C65 55 75 65 75 85 L75 105 L15 105 Z" fill="#991B1B" />
        <rect x="43" y="50" width="4" height="50" fill="#FEF3C7" fillOpacity="0.5" />
      </g>
      
      {/* Bottom Ribbon */}
      <path 
        d="M10 78 Q50 88 90 78 L95 86 Q50 98 5 86 Z" 
        fill="#991B1B" 
        className="drop-shadow-sm"
      />
      <text x="50" y="84" textAnchor="middle" fontSize="3.5" fill="white" className="font-bold tracking-widest uppercase" style={{ fontFamily: 'sans-serif' }}>
        The Future Begins Here
      </text>
    </svg>
  </div>
);

/**
 * Reusable Card component with enhanced styling
 */
const InstituteCard = ({ title, description, buttonText, buttonColor, hoverColor ,link}) => {
  return (
    <div className="group bg-white/80 backdrop-blur-sm border border-white rounded-[2.5rem] p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(180,83,9,0.12)] flex flex-col items-center text-center w-full max-w-[310px] transition-all duration-500 ease-out hover:-translate-y-2">
      
      <img src={school} alt='img' style={{
        width:100,
        marginBottom:20
      }}/>
      
      <div className="space-y-3 mb-8 flex-grow">
        <h3 className="text-[#0f172a] text-lg font-bold leading-[1.3] tracking-tight min-h-[3rem] flex items-center justify-center">
          {title}
        </h3>
        
        <p className="text-[#64748b] text-[11px] leading-relaxed font-medium px-2 opacity-80 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
          {description}
        </p>
      </div>
      
      <button 
      onClick={()=>window.open(link)}
        className={`w-full ${buttonColor} ${hoverColor} text-white py-3 rounded-2xl text-[12px] font-bold tracking-widest uppercase shadow-lg shadow-orange-200/20 active:scale-95 transition-all duration-300 transform`}
      >
        {buttonText}
      </button>
    </div>
  );
};

const App = () => {
  const institutes = [
    {
      title: "Vivekanand English Medium School",
      description: "CBSE Curriculum • Arts & Culture • Sports Excellence",
      buttonText: "Explore",
      buttonColor: "bg-[#FBBF24]",
      hoverColor: "hover:bg-[#D97706]",
      link : 'https://school.vivekanand.co.in'
    },
    {
      title: "Vivekanand ITI",
      description: "Modern Workshops • Industry Training • Job Placement",
      buttonText: "Explore",
      buttonColor: "bg-[#F97316]",
      hoverColor: "hover:bg-[#C2410C]",
      link : 'https://iti.vivekanand.co.in'
    },
    {
      title: "Vivekanand College",
      description: "Research Labs • Expert Faculty • Global Exposure",
      buttonText: "College Login",
      buttonColor: "bg-[#D97706]",
      hoverColor: "hover:bg-[#92400E]",
      link : 'https://vivekanand.co.in/'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FFFBEB] relative overflow-hidden font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-amber-200/30 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-orange-100/40 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto py-20 px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-black text-[#1e293b] mb-4 tracking-tight">
            Our Institutes
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-[2px] w-8 bg-amber-200 rounded-full" />
            <div className="w-12 h-1 bg-amber-500 rounded-full shadow-sm shadow-amber-500/20" />
            <div className="h-[2px] w-8 bg-amber-200 rounded-full" />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {institutes.map((institute, index) => (
            <InstituteCard 
              key={index}
              {...institute}
            />
          ))}
        </div>
        
      
      </div>
    </div>
  );
};

export default App;