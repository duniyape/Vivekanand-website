import React from 'react';
import { 
  Facebook, 
  Twitter, 
  Linkedin, 
  Youtube, 
  Instagram, 
  Rss,
  Phone,
  Mail,
  MapPin,
  ExternalLink
} from 'lucide-react';

const Footer = () => {
  const socials = [
    { icon: <Facebook size={16} />, color: 'hover:bg-[#1877F2]', label: 'Facebook', link: 'https://www.facebook.com/vivekanand.co.in' },
    { icon: <Twitter size={16} />, color: 'hover:bg-[#000000]', label: 'X' },
    { icon: <Linkedin size={16} />, color: 'hover:bg-[#0A66C2]', label: 'LinkedIn' },
    { icon: <Youtube size={16} />, color: 'hover:bg-[#FF0000]', label: 'YouTube' },
    { icon: <Instagram size={16} />, color: 'hover:bg-[#E4405F]', label: 'Instagram' },
    { icon: <span className="font-bold text-[10px]">G+</span>, color: 'hover:bg-[#DB4437]', label: 'Google Plus' },
    { icon: <span className="font-serif font-bold text-sm">P</span>, color: 'hover:bg-[#BD081C]', label: 'Pinterest' },
    { icon: <Rss size={14} />, color: 'hover:bg-[#EE802F]', label: 'RSS' },
  ];

  // Updated E-Support Links
  const supportLinks = [
    { name: 'NCVT New Delhi', url: 'https://www.ncvtmis.gov.in/' },
    { name: 'University Chhindwara', url: 'https://cuc.ac.in/' },
    { name: 'MPBSE Bhopal', url: 'https://mpbse.nic.in/' },
    { name: 'MP e-Pravesh', url: 'https://epravesh.mponline.gov.in/' },
  ];

  return (
    <footer className="w-full bg-[#fdf2b3] text-slate-800 font-sans pt-12 pb-6 px-6 md:px-16 lg:px-24">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        {/* Contact Us Column */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-extrabold text-[11px] uppercase tracking-[0.2em] text-slate-900 border-b border-slate-900/10 pb-1.5 w-fit">
            Contact Us
          </h3>
          <div className="space-y-2">
            <a href="tel:+919131202404" className="flex items-center space-x-2 group hover:text-blue-700 transition-colors">
              <Phone size={14} className="text-slate-500 group-hover:text-blue-700" />
              <span className="text-sm font-medium">+91 9131202404</span>
            </a>
            <a href="mailto:office@vivekanand.co.in" className="flex items-center space-x-2 group hover:text-blue-700 transition-colors">
              <Mail size={14} className="text-slate-500 group-hover:text-blue-700" />
              <span className="text-sm font-medium underline decoration-slate-300 underline-offset-4 group-hover:decoration-blue-700">office@vivekanand.co.in</span>
            </a>
          </div>
          <div className="pt-1">
            <div className="flex items-start space-x-2">
              <MapPin size={16} className="text-slate-500 mt-0.5 shrink-0" />
              <div className="text-xs leading-relaxed">
                <p className="font-bold text-slate-900 text-[11px]">Postal address:</p>
                <p className="mt-0.5">Vivekananda Kanya Mahavidhyalaya</p>
                <p>Khursara, Teh. - Kevalari, Seoni, MP</p>
              </div>
            </div>
          </div>
        </div>

        {/* E-Support Column */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-extrabold text-[11px] uppercase tracking-[0.2em] text-slate-900 border-b border-slate-900/10 pb-1.5 w-fit">
            E-Support
          </h3>
          <ul className="space-y-2">
            {supportLinks.map((item) => (
              <li key={item.name}>
                <a 
                  href={item.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center group text-slate-700 hover:text-blue-800 transition-all duration-200"
                >
                  <span className="w-1 h-1 rounded-full bg-slate-400 mr-2.5 group-hover:bg-blue-600 transition-colors"></span>
                  <span className="text-xs font-medium">{item.name}</span>
                  <ExternalLink size={10} className="ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Policy Column */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-extrabold text-[11px] uppercase tracking-[0.2em] text-slate-900 border-b border-slate-900/10 pb-1.5 w-fit">
            Policy
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="/policy" className="flex items-center group text-slate-700 hover:text-blue-800 transition-all duration-200">
                <span className="w-1 h-1 rounded-full bg-slate-400 mr-2.5 group-hover:bg-blue-600 transition-colors"></span>
                <span className="text-xs font-medium">Privacy Policy</span>
              </a>
            </li>
            <li>
              <a href="/terms" className="flex items-center group text-slate-700 hover:text-blue-800 transition-all duration-200">
                <span className="w-1 h-1 rounded-full bg-slate-400 mr-2.5 group-hover:bg-blue-600 transition-colors"></span>
                <span className="text-xs font-medium">Terms & Conditions</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Social Icons Grid */}
        <div className="flex flex-col items-start lg:items-end">
          <div className="shadow-lg shadow-black/5 border border-black/10 bg-[#fce99a] overflow-hidden rounded-md">
            <div className="grid grid-cols-4 w-fit">
              {socials.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`
                    w-10 h-10 flex items-center justify-center transition-all duration-300
                    border-black/5 group relative overflow-hidden
                    ${idx % 4 !== 3 ? 'border-r' : ''} 
                    ${idx < 4 ? 'border-b' : ''}
                    ${social.color} hover:text-white hover:scale-105 active:scale-95
                  `}
                >
                  <div className="relative z-10 transition-transform duration-300 group-hover:rotate-[360deg]">
                    {social.icon}
                  </div>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-white" />
                </a>
              ))}
            </div>
          </div>
          <span className="mt-3 text-[10px] uppercase tracking-widest text-slate-500 font-bold lg:text-right hidden md:block">
            Connect with us
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto h-[1px] bg-gradient-to-r from-transparent via-blue-900/20 to-transparent mb-6"></div>

      {/* Bottom Copyright Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div className="flex items-center space-x-2">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Designed by</span>
          <div className="flex flex-col items-center">
             <div className="flex items-center">
                <span className="font-black text-lg text-blue-900 tracking-tighter leading-none italic">Duniyape</span>
             </div>
             <span className="text-[7px] uppercase font-bold text-blue-800 tracking-[0.3em] leading-none mt-0.5">Technologies</span>
          </div>
        </div>
        
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          © Copyright 2024 - Vivekanand Mahavidyalaya. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;