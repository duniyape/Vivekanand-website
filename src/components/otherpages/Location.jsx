import React from 'react';

const Location = () => {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3695.1234567890!2d79.8974868!3d22.3687456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2b7f3b8b8b8b8b%3A0x1234567890abcdef!2sVivekanand%20Mahavidhyalaya!5e1!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

  return (
    <div className="bg-white py-12 px-4 flex flex-col items-center font-sans text-slate-800">
      {/* Header Section */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-pink-600 text-2xl">📍</span>
        <h2 className="text-2xl font-bold text-[#003366]">Locate Us</h2>
      </div>

      {/* Contact Details */}
      <div className="text-center space-y-2 mb-8">
        <p className="font-semibold">
          Phone: <span className="font-normal text-gray-700">+91-9424633628</span>
        </p>
        <p className="font-semibold">
          Email: <span className="font-normal text-gray-700">college@vivekanand.co.in</span>
        </p>
        <p className="max-w-2xl leading-relaxed">
          <span className="font-semibold">Address:</span> Vivekanand College, Gram - Khursara , Tehsil - Keolari , Seoni (M.P.) - 480994
        </p>
      </div>

      {/* Map Container */}
      <div className="w-full max-w-4xl border-4 border-gray-200 rounded-lg overflow-hidden shadow-lg">
        <iframe
          title="Vivekanand Mahavidhyalaya Map"
          src={mapUrl}
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
};

export default Location;