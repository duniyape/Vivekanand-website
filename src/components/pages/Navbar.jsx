import React, { useState } from 'react';
import { 
  FaFacebookF, FaTwitter, FaPinterestP, 
  FaInstagram, FaRss, FaPhoneAlt, FaEnvelope,
  FaCaretDown
} from 'react-icons/fa';
import { Link } from "react-router-dom";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const DropdownItem = ({ children, to }) => (
    <Link to={to} onClick={() => setOpenDropdown(null)}>
      <li className="px-4 py-2 hover:bg-[#a66a1e] cursor-pointer transition-colors border-b border-[#a66a1e]/30 last:border-0 whitespace-nowrap">
        {children}
      </li>
    </Link>
  );

  return (
    <nav className="w-full font-sans select-none relative z-50">
      {/* --- TOP SECTION --- */}
      <div className="bg-[#f3a033] px-6 py-3 flex flex-wrap justify-between items-start md:px-24">
        <div className="flex flex-col gap-1 text-[13px] font-medium text-black">
          <div className="flex items-center gap-2">
            <FaPhoneAlt size={12} /> <span>07694796317</span>
          </div>
          <div className="flex items-center gap-2">
            <FaEnvelope size={12} /> <span>college@vivekanand.co.in</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[14px] font-bold text-black pt-1">
          <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
          <span className="font-light text-gray-700">|</span>
          <Link to="/location" className="hover:text-white transition-colors">Locate Us</Link>
          <span className="font-light text-gray-700">|</span>
          <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
        </div>
      </div>

      {/* --- BOTTOM SECTION --- */}
      <div className="bg-[#da9035] px-6 py-3 flex flex-col md:flex-row justify-between items-center md:px-24 relative gap-4">
        
        <ul className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 md:gap-8 text-[15px] font-bold text-black tracking-tight">
          <Link to="/"> 
            <li className="cursor-pointer hover:text-white transition-colors">Home</li>
          </Link> 
          
          <li className="relative group">
            <button 
              onClick={() => toggleDropdown('courses')}
              className="flex items-center gap-1 hover:text-white transition-colors focus:outline-none"
            >
              Courses <FaCaretDown size={10} />
            </button>
            {openDropdown === 'courses' && (
              <ul className="absolute left-1/2 -translate-x-1/2 md:translate-x-0 md:left-0 mt-3 w-64 bg-[#b57a2a] text-white text-[13px] rounded-b shadow-xl py-1 animate-in fade-in slide-in-from-top-2 z-50">
                <DropdownItem to="/bsc">Bachelor of Science (B.Sc.)</DropdownItem>
                <DropdownItem to="/ba">Bachelor of Arts (B.A.)</DropdownItem>
                <DropdownItem to="/iti">Industrial Training Institute (ITI)</DropdownItem>
                <DropdownItem to="/diploma">Diploma in Elementary Education (D.El.Ed)</DropdownItem>
              </ul>
            )}
          </li>

          <Link to="/gallery">
            <li className="cursor-pointer hover:text-white transition-colors">Gallery</li>
          </Link>

          <li className="relative group">
            <button 
              onClick={() => toggleDropdown('pages')}
              className="flex items-center gap-1 hover:text-white transition-colors focus:outline-none"
            >
              Pages <FaCaretDown size={10} />
            </button>
            {openDropdown === 'pages' && (
              <ul className="absolute left-1/2 -translate-x-1/2 md:translate-x-0 md:left-0 mt-3 w-48 bg-[#b57a2a] text-white text-[13px] rounded-b shadow-xl py-1 z-50">
                <DropdownItem to="/about">About Us</DropdownItem>
                <DropdownItem to="/location">Locate Us</DropdownItem>
                <DropdownItem to="/contact">Contact Us</DropdownItem>
                <DropdownItem to="/currier">Careers</DropdownItem>
              </ul>
            )}
          </li>
        </ul>

        {/* Social Icons with Links */}
        <div className="flex items-center gap-6 text-black">
          <a href="https://www.facebook.com/vivekanand.co.in/" target="_blank" rel="noopener noreferrer">
            <FaFacebookF className="cursor-pointer hover:text-white text-lg" />
          </a>
          <FaTwitter className="cursor-pointer hover:text-white text-lg" />
          <a href="https://in.pinterest.com/vivekanandmahavidhyalaya/" target="_blank" rel="noopener noreferrer">
            <FaPinterestP className="cursor-pointer hover:text-white text-lg" />
          </a>
          <a href="https://www.instagram.com/vivekanand.maha.vidhyalaya" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="cursor-pointer hover:text-white text-lg" />
          </a>
          <FaRss className="cursor-pointer hover:text-white text-lg" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;