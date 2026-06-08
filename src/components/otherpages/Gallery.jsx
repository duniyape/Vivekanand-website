import React from 'react';

const Gallery = () => {
  const galleryItems = [
    { id: 'g1', url: 'https://in.pinterest.com/pin/1077345542120436146/', imgSrc: 'https://i.pinimg.com/736x/08/0f/4e/080f4ebb8e86886bae38148c7efdfb83.jpg' },
    { id: 'g2', url: 'https://in.pinterest.com/pin/1077345542120315318/', imgSrc: 'https://i.pinimg.com/736x/67/7d/e1/677de195d20660f12bb4fecba10f0798.jpg' },
    { id: 'g3', url: 'https://in.pinterest.com/pin/1077345542120314913/', imgSrc: 'https://i.pinimg.com/736x/f8/f2/1a/f8f21a3c718aa944da238edd34cd6bb7.jpg' },
    { id: 'g4', url: 'https://in.pinterest.com/pin/1077345542120160322/', imgSrc: 'https://i.pinimg.com/736x/6a/16/35/6a1635881566335594903e114278b216.jpg' },
    { id: 'g5', url: 'https://in.pinterest.com/pin/1077345542120128330/', imgSrc: 'https://i.pinimg.com/736x/6a/16/35/6a1635881566335594903e114278b216.jpg' },
  ];

  return (
    <section className="w-full bg-[#fdfdfd] py-16 px-4 md:px-10 font-sans">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-1">
            <span className="text-blue-500 font-bold tracking-[0.2em] uppercase text-[10px]">Official Gallery</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-none">
              College <span className="text-yellow-500 italic">Gallery</span>
            </h2>
          </div>
          
          <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm p-2 px-4 rounded-full border border-gray-100 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm">V</div>
            <div>
              <h3 className="font-bold text-gray-800 text-xs leading-none">Vivekanand Mahavidhyalaya</h3>
              <p className="text-[9px] text-gray-400 mt-1 uppercase tracking-widest">Pinterest Verified</p>
            </div>
          </div>
        </div>

        {/* Eye-Catching Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 items-start">
          {galleryItems.map((item) => (
            <div key={item.id} className="group relative">
              {/* Vibrant Glow Effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-blue-600 to-yellow-400 rounded-2xl blur-sm opacity-0 group-hover:opacity-20 transition duration-500"></div>
              
              <a 
                href={item.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative block bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-500 hover:shadow-xl"
              >
                <div className="p-1.5"> 
                  <img 
                    src={item.imgSrc} 
                    alt="Admission Poster" 
                    className="w-full h-auto object-contain rounded-lg"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>

                {/* Glassmorphism Info Card */}
                <div className="absolute inset-x-2 bottom-2">
                  <div className="bg-white/70 backdrop-blur-md p-2 rounded-lg border border-white/50 shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-black text-gray-800 uppercase tracking-tighter">Admission 25-26</span>
                      <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                         <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* Minimalist Button */}
        <div className="mt-16 text-center">
          <a 
            href="https://in.pinterest.com/vivekanandmahavidhyalaya/college-admission/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest hover:bg-red-600 transition-all shadow-lg active:scale-95"
          >
            FOLLOW ON <span className="text-gray-400">PINTEREST</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;