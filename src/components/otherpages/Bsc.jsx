import React from 'react';

const Bsc = () => {
  const courses = [
    {
      title: "B.Sc. (Mathematics)",
      image: "/bsc.jpeg", // Updated image name
      description: "Focus on pure & applied mathematics, logic, problem-solving skills...",
      duration: "3 Years (Full-time)",
      eligibility: "10+2 with Mathematics - min 45%",
      syllabus: ["Calculus", "Algebra", "Real Analysis", "Probability", "Discrete Math"],
      prospects: ["Data Analyst", "Researcher", "Teacher", "Actuary"]
    },
    {
      title: "B.Sc. (Biology)",
      image: "/bio.png", // Updated image name
      description: "Study of living organisms, genetics, microbiology, ecology...",
      duration: "3 Years (Full-time)",
      eligibility: "10+2 with Biology - min 45%",
      syllabus: ["Cell Biology", "Genetics", "Microbiology", "Biochemistry"],
      prospects: ["Biotechnologist", "Lab Technician", "Environmental Scientist", "Teacher"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-12 font-sans w-full">
      {/* Container set to full width for your 14-inch screen */}
      <div className="w-full mx-auto">
        
        {/* Main Header Card - Full Width */}
        <div className="bg-white rounded-lg shadow-soft p-10 mb-10 text-center border-t-4 border-[#b57a2a] w-full">
          <h1 className="text-[#b57a2a] text-4xl md:text-5xl font-serif font-bold mb-6">
            Bachelor of Science (B.Sc.)
          </h1>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-6xl mx-auto">
            The Bachelor of Science (B.Sc.) program offers you with strong foundation in all specializations of science. 
            It is designed to provide students with a comprehensive understanding of scientific principles, methodologies, 
            and applications. The program emphasizes both theoretical knowledge and practical skills, preparing graduates 
            for various careers in science, research, and education.
          </p>
        </div>

        {/* Course Detail Cards - Full Width */}
        <div className="space-y-10 w-full">
          {courses.map((course, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row border-l-[8px] border-[#3b71ca] w-full">
              
              {/* Left Side: Image Section (Fixed width on desktop, full on mobile) */}
              <div className="w-full md:w-[400px] p-8 flex-shrink-0">
                <div className="rounded-lg overflow-hidden border border-gray-200 shadow-md h-full bg-white">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Right Side: Content Section (Takes remaining full width) */}
              <div className="flex-grow p-8 md:pl-2">
                <h2 className="text-[#b57a2a] text-3xl font-bold mb-4 border-b-2 border-[#f3a033] inline-block pb-1">
                  {course.title}
                </h2>
                <p className="text-gray-600 text-lg italic mb-8">{course.description}</p>

                {/* Info Boxes - Full Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <div className="bg-[#e7f0fd] p-4 rounded shadow-sm border-b-2 border-[#3b71ca]/20">
                    <span className="block font-bold text-[#b57a2a] text-xs uppercase tracking-wider mb-1">Duration</span>
                    <span className="text-gray-800 font-semibold">{course.duration}</span>
                  </div>
                  <div className="bg-[#e7f0fd] p-4 rounded shadow-sm border-b-2 border-[#3b71ca]/20">
                    <span className="block font-bold text-[#b57a2a] text-xs uppercase tracking-wider mb-1">Eligibility</span>
                    <span className="text-gray-800 font-semibold">{course.eligibility}</span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <div className="bg-[#f8faff] p-6 rounded-lg border border-[#e7f0fd]">
                    <h3 className="font-bold text-[#b57a2a] text-sm uppercase mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#3b71ca] rounded-full"></span>
                      Syllabus Highlights
                    </h3>
                    <ul className="text-gray-700 space-y-2 grid grid-cols-2">
                      {course.syllabus.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <span className="text-[#3b71ca]">▹</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-[#f8faff] p-6 rounded-lg border border-[#e7f0fd]">
                    <h3 className="font-bold text-[#b57a2a] text-sm uppercase mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#3b71ca] rounded-full"></span>
                      Career Prospects
                    </h3>
                    <ul className="text-gray-700 space-y-2 grid grid-cols-2">
                      {course.prospects.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <span className="text-[#3b71ca]">▹</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Area */}
                <div className="mt-10 flex justify-end md:justify-start">
                  <button className="bg-[#004085] text-white px-10 py-3 rounded text-base font-bold hover:bg-[#002752] transition-all transform hover:-translate-y-1 shadow-xl uppercase tracking-widest">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Bsc;