import React from 'react';

const Iti = () => {
  return (
    <div className="bg-gray-50 min-h-screen w-full font-sans">
      {/* Main Container - Now using w-full and no max-width for "Full Width" effect */}
      <div className="w-full bg-white shadow-sm border-b border-gray-100 p-6 md:p-12">
        
        {/* Main Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-yellow-800 mb-12">
          Industrial Training Institute (ITI)
        </h1>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column: Image - Adjusted for ITI.png */}
          <div className="w-full lg:w-1/3">
            <div className="rounded-lg overflow-hidden shadow-md border border-gray-200">
              <img 
                src="iti.png" 
                alt="ITI Vocational Training" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Content Area */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            <section>
              <p className="text-gray-700 leading-relaxed text-base">
                The <span className="font-bold text-yellow-800">ITI</span> program provides vocational training designed to prepare students for specific trades. 
                It's ideal for students seeking job-oriented skills and specialized education after 10th. 
                The curriculum blends training with practical technical knowledge in fields like 
                <span className="italic"> Electrician and Fitter.</span>
              </p>
            </section>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 p-5 rounded-md border-l-4 border-blue-200">
                <h3 className="font-bold text-yellow-700 mb-1">Duration</h3>
                <p className="text-sm text-gray-700">1 - 2 Years (depending on trade)</p>
              </div>
              <div className="bg-blue-50 p-5 rounded-md border-l-4 border-blue-200">
                <h3 className="font-bold text-yellow-700 mb-1">Eligibility</h3>
                <p className="text-sm text-gray-700">
                  10th or 12th pass from a recognized board (depending on trade)
                </p>
              </div>
            </div>

            {/* Offered Trades Section */}
            <div className="bg-blue-50 p-6 rounded-md">
              <h3 className="font-bold text-yellow-700 mb-3">Offered Trades</h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Electrician</li>
                <li>Fitter</li>
              </ul>
            </div>

            {/* Career Prospects Section */}
            <div className="bg-blue-50 p-6 rounded-md">
              <h3 className="font-bold text-yellow-700 mb-3 flex items-center">
                Career Prospects <span className="ml-2 text-xs">⚙️</span>
              </h3>
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-2 ml-2">
                <li>Junior Technician</li>
                <li>Apprentice in industries</li>
                <li>Government job opportunities (PSUs / Railways)</li>
                <li>Self-employment / Own workshop set-up</li>
                <li>Further diploma or engineering studies</li>
              </ul>
            </div>

            {/* Apply Button Container */}
            <div className="mt-6 flex justify-center md:justify-start">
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

export default Iti;