import React from 'react';

const Diploma = () => {
  return (
    <div className="bg-gray-50 min-h-screen w-full font-sans">
      {/* Full-width container with padding for large screens */}
      <div className="w-full bg-white shadow-sm border-b border-gray-100 p-6 md:p-12 lg:px-20">
        
        {/* Main Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-yellow-800 mb-12">
          Diploma in Elementary Education (D.El.Ed.)
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column: Image - Updated name to diploma.png */}
          <div className="w-full lg:w-1/3">
            <div className="rounded-lg overflow-hidden shadow-md border border-gray-200">
              <img 
                src="diploma.png" 
                alt="Diploma in Elementary Education" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right Column: Content Area - Using w-full for maximum coverage */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            <section>
              <p className="text-gray-700 leading-relaxed text-base">
                The <span className="font-bold text-yellow-800">Diploma in Elementary Education (D.El.Ed.)</span> is a two-year professional program 
                designed for aspiring teachers...
              </p>
            </section>

            {/* Duration and Eligibility Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-5 rounded-md border-l-4 border-blue-200">
                <h3 className="font-bold text-yellow-700 mb-1">Duration</h3>
                <p className="text-sm text-gray-700">2 Years (Full-time)</p>
              </div>
              <div className="bg-blue-50 p-5 rounded-md border-l-4 border-blue-200">
                <h3 className="font-bold text-yellow-700 mb-1">Eligibility</h3>
                <p className="text-sm text-gray-700">
                  10+2 with minimum 50% from a recognized board (relaxation as per norms)
                </p>
              </div>
            </div>

            {/* Key Highlights Section */}
            <div className="bg-blue-50 p-6 rounded-md">
              <h3 className="font-bold text-yellow-700 mb-3">Key Highlights</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Understanding of child development and learning theories.</li>
                <li>Teaching strategies for elementary levels.</li>
                <li>Practical internships and school attachments.</li>
                <li>Focus on inclusive and special needs education.</li>
                <li>Classroom management and communication skills.</li>
                <li>Preparation for eligibility tests like TET, CTET.</li>
              </ul>
            </div>

            {/* Syllabus Highlights Section */}
            <div className="bg-blue-50 p-6 rounded-md">
              <h3 className="font-bold text-yellow-700 mb-3">Syllabus Highlights</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Childhood and Development of Children</li>
                <li>Pedagogy of Elementary School Subjects</li>
                <li>Art Education</li>
                <li>Health, Physical Education and Yoga</li>
                <li>Internship and School Experience Program</li>
                <li>Assessment for Learning</li>
              </ul>
            </div>

            {/* Career Prospects Section */}
            <div className="bg-blue-50 p-6 rounded-md">
              <h3 className="font-bold text-yellow-700 mb-3">Career Prospects</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Primary School Teacher (Govt. & Private)</li>
                <li>Nursery Teacher</li>
                <li>Assistant Teacher</li>
                <li>Home Tutor</li>
                <li>Content Developer for Educational Materials</li>
              </ul>
            </div>

            {/* Apply Button */}
            <div className="mt-6 flex justify-center md:justify-end">
              <button className="bg-[#0b437a] hover:bg-blue-900 text-white font-semibold py-3 px-12 rounded shadow-md transition-all">
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Diploma;