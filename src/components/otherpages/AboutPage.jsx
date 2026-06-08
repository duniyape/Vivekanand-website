import React from 'react';
// Import local images from the assets folder
import mainBuildingImg from '../../assets/mainbuilding.jpeg';
import schoolImg from '../../assets/school.png';
import founder from '../../assets/praveen.jpg';
import amitImg from '../../assets/amit.png';
import payalImg from '../../assets/payal.png'; // Added import for Payal's image
import lataImg from '../../assets/lata.png';
import vmvImg from '../../assets/vmv.png';

const AboutPage = () => {
  const campusImages = [
    { src: mainBuildingImg, label: "Main Building" },
    { src: "https://rkigzb.com/images/infras3.jpg", label: "Library Block" },
    { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROKb8qiveispdf72xO2Dgp6ongVTrTAY3GJw&s", label: "Science Lab" },
    { src: "https://cdnbbsr.s3waas.gov.in/s3kv010c1cfd8664e086e0f91209174eb4/uploads/2024/07/2024071921-1024x771.jpeg", label: "Computer Lab" },
  ];

  const leadership = [
    { 
      name: "Dr. Praveen Charde", 
      role: "Founder Member", 
      img: founder 
    },
    { 
      name: "Mr. Amit Umre", 
      role: "Head, ITI Division", 
      img: amitImg 
    },
    { 
      name: "Ms. Payal Tembhare", 
      role: "School In-charge", 
      img: payalImg // Updated to use payalImg
    },
    { 
      name: "Ms. Lata Bhigwane", 
      role: "D.El.Ed / College In-charge", 
      img: lataImg 
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-8 font-sans text-gray-700 bg-white">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-[#002855] mb-2">
          About Vivekanand Kanya Mahavidyalaya
        </h1>
        <p className="italic text-gray-500">
          Empowering Women Through Quality Education In A Rural Heartland
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Section: Main Content */}
        <div className="lg:w-2/3">
          <p className="mb-6 leading-relaxed">
            Vivekanand Kanya Mahavidyalaya, situated in Khursara (Teh. Keolari, Dist. Seoni, M.P), 
            is a premier college focused on women's education and holistic development. With 
            affiliations to vocational teacher training, this college stands out for its social 
            upliftment programs. The college offers B.A., B.Sc., B.Com, and B.Ed. training to 
            girls from rural backgrounds.
          </p>

          <h2 className="text-xl font-bold text-[#002855] mb-4">Why Choose Us?</h2>
          <ul className="list-disc ml-5 space-y-2 mb-8">
            <li>Qualified and experienced teaching faculty</li>
            <li>Fully equipped science and computer labs</li>
            <li>Scholarship and government-aided programs</li>
            <li>Safe, structured, and disciplined environment</li>
          </ul>

          <h2 className="text-xl font-bold text-[#002855] mb-6">Campus Glimpses</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {campusImages.map((item, index) => (
              <div key={index} className="text-center">
                <div className="border p-1 rounded shadow-sm hover:shadow-md transition-shadow h-28 overflow-hidden bg-gray-100">
                  <img 
                    src={item.src} 
                    alt={item.label} 
                    className="w-full h-full object-cover rounded" 
                  />
                </div>
                <p className="text-xs mt-2 font-medium">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section: Sidebar (Our Leadership) */}
        <div className="lg:w-1/3 bg-gray-50 rounded-xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-xl font-bold text-[#002855] text-center mb-8 border-b pb-2">
            Our Leadership
          </h2>
          <div className="space-y-10">
            {leadership.map((person, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden mb-3 bg-white">
                  <img 
                    src={person.img} 
                    alt={person.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <h3 className="font-bold text-gray-800">{person.name}</h3>
                <p className="text-sm text-gray-500">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;