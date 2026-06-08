import React from 'react';

const LoginPage = () => {
  return (
    // Removed overall page padding; moved content down with mt-32
    <div className="flex justify-center min-h-screen bg-white font-sans">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');
          .font-cursive { font-family: 'Great Vibes', cursive; }
          .input-border { border: 1.2px solid #a34949; }
        `}
      </style>

      <div className="flex flex-col items-center w-full max-w-[450px] mt-32">
        
        {/* Header Section: Reduced gap (5%) and increased side image sizes */}
        <div className="relative flex items-center justify-center w-full h-24 mb-1">
          {/* Left Image - Increased size and tight gap */}
          <img 
            src="left.jpeg" 
            alt="" 
            className="w-24 h-auto translate-x-4 z-0 opacity-90" 
          />
          
          {/* Middle Profile Image */}
          <div className="relative z-10">
            <div className="w-20 h-20 rounded-full border-[1.5px] border-[#a34949] overflow-hidden bg-white shadow-sm">
              <img 
                src="middle.jpeg" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Image - Increased size and tight gap */}
          <img 
            src="right.jpeg" 
            alt="" 
            className="w-24 h-auto -translate-x-4 z-0 opacity-90" 
          />
        </div>

        {/* Heading: Darkened color and reduced size by ~20% */}
        <h1 className="font-cursive text-[#8b3a3a] text-[1.4rem] mb-2 tracking-wide text-center">
          Vivekanand Adhyak Vidyalaya
        </h1>

        {/* Form: Positioned just below the heading with minimal spacing */}
        <form className="flex flex-col items-center w-full max-w-[240px] space-y-2">
          
          <div className="w-full">
            <label className="font-cursive text-lg text-gray-800 ml-1 block">
              Email
            </label>
            <input 
              type="email" 
              placeholder="Enter Your Email..."
              className="w-full px-3 py-1 input-border rounded-lg focus:outline-none placeholder:italic placeholder:text-gray-300 text-[12px] bg-transparent"
            />
          </div>

          <div className="w-full">
            <label className="font-cursive text-xl text-gray-800 ml-1 block">
              Password
            </label>
            <input 
              type="password" 
              placeholder="Enter Your Password..."
              className="w-full px-3 py-1 input-border rounded-lg focus:outline-none placeholder:italic placeholder:text-gray-300 text-[12px] bg-transparent"
            />
          </div>

          {/* Compact Button */}
          <div className="pt-2">
            <button 
              type="submit"
              className="flex items-center bg-[#fde2e2] border-[1.2px] border-[#a34949] rounded-full pl-5 pr-1 py-0.5 hover:bg-[#fbd3d3] transition-all"
            >
              <span className="font-cursive text-[#a34949] text-lg mr-3">Login</span>
              <div className="bg-[#a34949] text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px]">
                →
              </div>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;