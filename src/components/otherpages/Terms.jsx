import React, { useState } from 'react';
import { Shield, Mail, Phone, MapPin, ChevronRight, BookOpen, Scale, AlertCircle, CreditCard, Gavel, FileText } from 'lucide-react';

const TermsAndConditions = () => {
  const [activeSection, setActiveSection] = useState('intro');

  const sections = [
    { id: 'intro', title: 'Acceptance of Terms', icon: <Scale className="w-5 h-5" /> },
    { id: 'admission', title: '1. Admission & Eligibility', icon: <FileText className="w-5 h-5" /> },
    { id: 'conduct', title: '2. Code of Conduct', icon: <Shield className="w-5 h-5" /> },
    { id: 'fees', title: '3. Fees & Payments', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'intellectual', title: '4. Intellectual Property', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'liability', title: '5. Limitation of Liability', icon: <AlertCircle className="w-5 h-5" /> },
    { id: 'governing', title: '6. Governing Law', icon: <Gavel className="w-5 h-5" /> },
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
        
        {/* Branding/Title Section */}
        <div className="mb-12 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-200">
                <Scale className="text-white w-8 h-8" />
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
          
          {/* Sidebar Navigation */}
          <aside className="hidden lg:block lg:w-64 flex-shrink-0">
            <nav className="sticky top-8 space-y-1">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-3">Sections</p>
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
                  <span className="text-blue-600 text-xs font-black uppercase tracking-widest">Institution Rules</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Terms & Conditions</h2>
                <p className="text-slate-400 font-medium mb-8">Last Updated: February 20, 2025</p>
                
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8 relative">
                  <p className="text-lg leading-relaxed text-slate-700 relative z-10">
                    Welcome to <strong>Vivekanand Mahavidyalaya</strong>. By accessing our services, enrolling in our courses, or using our campus facilities, you agree to comply with and be bound by the following terms and conditions of <strong>H B P Mahajan Charitable Trust</strong>.
                  </p>
                </div>
              </div>

              {/* Section 1 */}
              <section id="admission" className="mb-16 scroll-mt-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg shadow-slate-200">1</div>
                  <h3 className="text-2xl font-bold text-slate-900">Admission & Eligibility</h3>
                </div>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Admission to the Mahavidyalaya is subject to the eligibility criteria defined by the affiliating University and the Management.
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    "Submission of false documents will lead to immediate cancellation of admission.",
                    "The institution reserves the right to refuse admission without providing a specific reason.",
                    "Students must meet the minimum attendance requirements (usually 75%) to appear for examinations."
                  ].map((text, i) => (
                    <div key={i} className="flex items-start p-4 bg-slate-50 rounded-xl border border-transparent">
                      <ChevronRight className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="ml-2 text-slate-700 text-sm">{text}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 2 */}
              <section id="conduct" className="mb-16 scroll-mt-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg shadow-slate-200">2</div>
                  <h3 className="text-2xl font-bold text-slate-900">Code of Conduct</h3>
                </div>
                <div className="prose prose-slate text-slate-600 leading-relaxed max-w-none">
                  <p>Students and staff are expected to maintain the highest standards of discipline and professional behavior within the campus premises.</p>
                  <ul className="list-disc pl-5 mt-4 space-y-2">
                    <li>Ragging is strictly prohibited and is a punishable offense under law.</li>
                    <li>Damage to college property will be met with strictly enforced penalties and fines.</li>
                    <li>The use of mobile phones in classrooms and laboratories is restricted as per department guidelines.</li>
                  </ul>
                </div>
              </section>

              {/* Section 3 */}
              <section id="fees" className="mb-16 scroll-mt-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold mr-4 shadow-lg shadow-slate-200">3</div>
                  <h3 className="text-2xl font-bold text-slate-900">Fees & Payments</h3>
                </div>
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
                  <p className="text-blue-900 font-bold mb-4">Payment Policy:</p>
                  <ul className="space-y-3 text-sm text-blue-800">
                    <li className="flex items-center"><ChevronRight className="w-4 h-4 mr-2"/> All fees must be paid by the prescribed due date.</li>
                    <li className="flex items-center"><ChevronRight className="w-4 h-4 mr-2"/> Late payments may attract a fine as decided by the management.</li>
                    <li className="flex items-center"><ChevronRight className="w-4 h-4 mr-2"/> Fees once paid are non-refundable unless specified otherwise by university norms.</li>
                  </ul>
                </div>
              </section>

              {/* Section 4 & 5 Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <section id="intellectual" className="scroll-mt-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
                    4. Intellectual Property
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    All educational materials, website content, and logos are the property of H B P Mahajan Charitable Trust. Unauthorized reproduction is prohibited.
                  </p>
                </section>
                <section id="liability" className="scroll-mt-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                    <AlertCircle className="w-5 h-5 mr-2 text-blue-600" />
                    5. Liability
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    The institution is not responsible for the loss of personal belongings of students or visitors within the campus or hostel premises.
                  </p>
                </section>
              </div>

              {/* Section 6 */}
              <section id="governing" className="mb-16 scroll-mt-8">
                <div className="flex items-center mb-4">
                  <Gavel className="w-6 h-6 text-slate-900 mr-3" />
                  <h3 className="text-2xl font-bold text-slate-900">Governing Law</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the courts in Seoni, Madhya Pradesh.
                </p>
              </section>

              {/* Contact Section */}
              <section id="contact" className="scroll-mt-8 pt-10 border-t border-slate-100">
                <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                  
                  <div className="relative z-10">
                    <h3 className="text-3xl font-black mb-8">Contact & Grievances</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div className="flex items-start">
                          <MapPin className="w-6 h-6 text-blue-400 mr-4 mt-1" />
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Postal Address</p>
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
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Office Phone</p>
                            <p className="text-slate-100">+91 9754449818</p>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Mail className="w-6 h-6 text-blue-400 mr-4" />
                          <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Inquiry</p>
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
            H B P Mahajan Charitable Trust Legal Department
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
  return <TermsAndConditions />;
}