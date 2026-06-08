import React, { useState } from 'react';
import { Shield, Mail, Phone, MapPin, ChevronRight, BookOpen, Lock, Globe, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = [
    { id: 'intro', title: 'Introduction', icon: <Shield className="w-5 h-5" /> },
    { id: 'collection', title: '1. Information We Collect', icon: <FileText className="w-5 h-5" /> },
    { id: 'usage', title: '2. How We Use Information', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'security', title: '3. Data Protection', icon: <Lock className="w-5 h-5" /> },
    { id: 'cookies', title: '4. Cookies', icon: <Globe className="w-5 h-5" /> },
    { id: 'contact', title: '7. Contact Us', icon: <Mail className="w-5 h-5" /> },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Branding/Title Section for when Navbar is absent */}
        <div className="mb-12 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
                <Shield className="text-white w-8 h-8" />
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">VIVEKANAND MAHAVIDYALAYA</h1>
                <p className="text-sm text-blue-600 font-bold uppercase tracking-widest mt-1">H B P Mahajan Charitable Trust</p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center bg-white px-3 py-2 rounded-full border border-slate-200">
                <Phone className="w-3 h-3 mr-2 text-blue-500" /> +91 9754449818
              </span>
              <span className="flex items-center bg-white px-3 py-2 rounded-full border border-slate-200">
                <Mail className="w-3 h-3 mr-2 text-blue-500" /> office@vivekanand.co.in
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Navigation - Hidden on mobile, visible on desktop */}
          <aside className="hidden lg:block lg:w-64 flex-shrink-0">
            <nav className="sticky top-8 space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">Contents</p>
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                    activeSection === section.id 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
                    : 'text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200'
                  }`}
                >
                  <span className={`mr-3 ${activeSection === section.id ? 'text-white' : 'text-slate-400'}`}>
                    {section.icon}
                  </span>
                  {section.title}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 md:p-16">
              <div id="intro" className="mb-12 border-b border-slate-100 pb-10">
                <div className="flex items-center space-x-2 mb-4">
                  <span className="h-px w-8 bg-blue-600"></span>
                  <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Legal Document</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Privacy Policy</h2>
                <p className="text-slate-400 font-medium mb-8">Last Updated: February 20, 2025</p>
                
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8 relative">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Shield className="w-24 h-24 text-slate-900" />
                  </div>
                  <p className="text-xl leading-relaxed text-slate-700 italic relative z-10">
                    "At <strong>Vivekanand Mahavidyalaya</strong>, we are committed to protecting the privacy and security of the personal information of our students, staff, and visitors."
                  </p>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg">
                  This Privacy Policy describes how we collect, use, and safeguard your information when you interact with our institution or use our website.
                </p>
              </div>

              {/* Section 1 */}
              <section id="collection" className="mb-16 scroll-mt-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg shadow-slate-200">1</div>
                  <h3 className="text-2xl font-bold text-slate-900">Information We Collect</h3>
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  We may collect personal information that you provide to us directly through admission forms, inquiry forms, or online portals.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "Personal Identifiers", desc: "Name, Date of Birth, Gender, Nationality", icon: <FileText className="w-4 h-4 text-blue-500"/> },
                    { title: "Contact Information", desc: "+91 9754449818, Email, Postal Address", icon: <Phone className="w-4 h-4 text-green-500"/> },
                    { title: "Academic Records", desc: "History, certificates, and marks", icon: <BookOpen className="w-4 h-4 text-purple-500"/> },
                    { title: "Technical Data", desc: "IP addresses and browser types", icon: <Globe className="w-4 h-4 text-orange-500"/> }
                  ].map((item, i) => (
                    <div key={i} className="group p-5 bg-white border border-slate-200 rounded-2xl hover:border-blue-200 hover:shadow-md transition-all duration-300">
                      <div className="flex items-center mb-2">
                        {item.icon}
                        <p className="font-bold text-slate-900 ml-2 uppercase text-xs tracking-wider">{item.title}</p>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 2 */}
              <section id="usage" className="mb-16 scroll-mt-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg shadow-slate-200">2</div>
                  <h3 className="text-2xl font-bold text-slate-900">Usage of Information</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Processing admissions and enrollment.",
                    "Maintaining academic and attendance records.",
                    "Communicating important updates, news, and notifications.",
                    "Complying with statutory requirements from educational boards.",
                    "Improving our services and website experience."
                  ].map((text, i) => (
                    <div key={i} className="flex items-center p-4 bg-slate-50 rounded-xl border border-transparent hover:border-slate-200 transition-colors">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mr-3 flex-shrink-0">
                        <ChevronRight className="w-4 h-4 text-blue-600" />
                      </div>
                      <span className="text-slate-700 font-medium">{text}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 3 & 4 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <section id="security" className="scroll-mt-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-blue-600" />
                    3. Data Protection
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Access to personal data is limited to authorized personnel only. We do not sell or trade your information except as required by law.
                  </p>
                </section>
                <section id="cookies" className="scroll-mt-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                    <Globe className="w-5 h-5 mr-2 text-blue-600" />
                    4. Cookies
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Our website uses cookies to enhance user experience. You can manage cookie settings through your browser preferences.
                  </p>
                </section>
              </div>

              {/* Contact Section */}
              <section id="contact" className="scroll-mt-8 pt-10 border-t border-slate-100">
                <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-3xl font-black mb-8">Contact Our Office</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div className="flex items-start">
                          <MapPin className="w-6 h-6 text-blue-400 mr-4 mt-1" />
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Address</p>
                            <p className="text-slate-100 text-sm leading-relaxed">
                              Vivekananda Kanya Mahavidhyalaya<br />
                              Khursara, Teh. - Kevalari,<br />
                              Seoni, MP, India
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-6">
                        <div className="flex items-center">
                          <Phone className="w-6 h-6 text-blue-400 mr-4" />
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Direct Line</p>
                            <p className="text-slate-100">+91 9754449818</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Mail className="w-6 h-6 text-blue-400 mr-4" />
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Official Email</p>
                            <a href="mailto:office@vivekanand.co.in" className="text-blue-400 hover:text-blue-300 transition-colors">office@vivekanand.co.in</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>

        {/* Simplified Footer */}
        <div className="mt-16 text-center border-t border-slate-200 pt-8">
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">
            Managed by H B P Mahajan Charitable Trust
          </p>
          <p className="text-slate-400 text-xs mt-2">
            © {new Date().getFullYear()} Vivekanand Mahavidyalaya. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return <PrivacyPolicy />;
}