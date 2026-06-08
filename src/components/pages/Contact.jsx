import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactCard = ({ icon: Icon, title, description, details }) => {
  return (
    <div 
      className={`
        relative flex flex-col items-center text-center p-6 rounded-2xl transition-all duration-500 ease-out cursor-pointer
        bg-white border border-gray-100 shadow-sm
        hover:shadow-2xl hover:shadow-amber-200/40 hover:-translate-y-3 hover:scale-[1.02] hover:border-amber-200
        group overflow-hidden
      `}
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 via-amber-50/0 to-amber-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Decorative Radial Glow */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-amber-100/30 rounded-full blur-3xl group-hover:bg-amber-200/50 transition-colors duration-500" />

      {/* Icon Container */}
      <div className="relative z-10 mb-5 p-4 bg-gray-50 rounded-2xl group-hover:bg-amber-100 group-hover:rotate-6 transition-all duration-500 ease-out">
        <Icon 
          size={24} 
          className="text-gray-600 group-hover:text-amber-600 transition-colors duration-500"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-amber-900 transition-colors duration-300">
          {title}
        </h3>

        <p className="text-xs text-gray-500 mb-2 leading-relaxed max-w-[180px]">
          {description}
        </p>

        <div className="h-[1px] w-8 bg-gray-100 mx-auto mb-3 group-hover:w-16 group-hover:bg-amber-200 transition-all duration-500" />

        <p className="text-xs font-semibold text-gray-700 group-hover:text-amber-700 transition-colors duration-300">
          {details}
        </p>
      </div>
    </div>
  );
};

const App = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Support",
      description: "Available 24/7 for immediate assistance.",
      details: "+91-6260356001"
    },
    {
      icon: Mail,
      title: "Email Us",
      description: "Send us your queries and feedback.",
      details: "office@vivekanand.co.in"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Gram - Khursara, Tehsil - Keolari, District - Seoni,",
      details: "Madhya Pradesh"
    }
  ];

  return (
    <div className="min-h-screen bg-[#fffef5] flex flex-col items-center justify-center p-6 font-sans selection:bg-amber-100">
      {/* Header Section */}
      <div className="text-center mb-16 relative">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-4 tracking-tight">
          Connect With Us
        </h1>
        <div className="w-12 h-1 bg-amber-400 mx-auto mb-4 rounded-full" />
        <p className="text-gray-500 text-sm md:text-base font-medium max-w-xs mx-auto">
          Engage your journey of growth and excellence.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full px-4">
        {contactInfo.map((info, index) => (
          <ContactCard 
            key={index}
            icon={info.icon}
            title={info.title}
            description={info.description}
            details={info.details}
          />
        ))}
      </div>

     
    </div>
  );
};

export default App;