import React from 'react';

const Ba = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-10 px-4 md:px-20 font-sans">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto bg-white shadow-sm border border-gray-100 rounded-sm overflow-hidden p-8">
        
        {/* Main Title */}
        <h1 className="text-3xl font-bold text-center text-yellow-800 mb-10">
          Bachelor of Arts (B.A.)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Image */}
          <div className="lg:col-span-4">
            <div className="rounded-lg overflow-hidden shadow-md">
              <img 
                src="BA.png" 
                alt="Bachelor of Arts Students in Library" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right Column: Intro, Duration, Eligibility */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <section>
              <h2 className="text-2xl font-bold text-yellow-700 mb-3">Bachelor of Arts (B.A.)</h2>
              <p className="text-gray-700 leading-relaxed text-sm">
                The Bachelor of Arts (B.A.) program at our college offers a comprehensive and flexible 
                education in a wide array of humanities, social sciences, and fine arts disciplines. 
                Designed to cultivate critical thinking, analytical reasoning, and effective communication 
                skills, the B.A. curriculum prepares students for diverse career paths and advanced 
                academic pursuits. Students can choose from a rich selection of specializations, 
                allowing them to tailor their studies to their interests and career aspirations.
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Duration Box */}
              <div className="bg-blue-50 p-4 rounded-md border-l-4 border-blue-200">
                <h3 className="font-bold text-yellow-700 mb-1">Duration</h3>
                <p className="text-sm text-gray-700">3 Years (Full-time)</p>
              </div>
              {/* Eligibility Box */}
              <div className="bg-blue-50 p-4 rounded-md border-l-4 border-blue-200">
                <h3 className="font-bold text-yellow-700 mb-1">Eligibility</h3>
                <p className="text-xs text-gray-700 leading-tight">
                  Successful completion of 10+2 (or equivalent) from a recognized board/university 
                  with a minimum aggregate of 45% (may vary based on specialization and university guidelines).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Sections */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Specializations & Syllabus */}
          <div className="flex flex-col gap-6">
            <div className="bg-blue-50 p-6 rounded-md">
              <h3 className="font-bold text-yellow-700 mb-3">Key Specializations</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Hindi Literature</li>
                <li>Political Science</li>
                <li>Sociology</li>
                <li>Geography</li>
              </ul>
            </div>

            <div className="bg-blue-50 p-6 rounded-md">
              <h3 className="font-bold text-yellow-700 mb-3">Syllabus Highlights</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Foundational courses in chosen major and minor subjects.</li>
                <li>Interdisciplinary electives to broaden perspective.</li>
                <li>Language proficiency and communication skills development.</li>
                <li>Introduction to research methodologies and academic writing.</li>
                <li>Optional internships and field projects for practical experience.</li>
                <li>Emphasis on critical analysis, debate, and independent study.</li>
              </ul>
            </div>
          </div>

          {/* Career Prospects */}
          <div className="bg-blue-50 p-6 rounded-md flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-yellow-700 mb-3">Career Prospects</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Civil Services (IAS, IPS, etc.)</li>
                <li>Teacher/Lecturer (after further qualification like B.Ed/M.A.)</li>
                <li>Social Worker, NGO Professional</li>
                <li>Human Resources Manager</li>
                <li>Marketing and Advertising Executive</li>
                <li>Public Relations Specialist</li>
                <li>Policy Analyst</li>
              </ul>
            </div>
            
            {/* Apply Button */}
            <div className="mt-10 flex justify-center lg:justify-end">
              <button className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-10 rounded-md transition-colors duration-200">
                Apply Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Ba;