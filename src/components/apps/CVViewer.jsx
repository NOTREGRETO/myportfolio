import React from 'react';
import { Phone, Mail, MapPin, Shield, Terminal, Globe, Award, BookOpen, ExternalLink } from 'lucide-react';

const CVViewer = () => {
  return (
    <div className="h-full bg-gray-500 overflow-y-auto p-4 md:p-8 flex justify-center">
      <div className="bg-white w-full max-w-[800px] shadow-2xl min-h-[1056px] p-10 text-gray-800 font-sans selection:bg-blue-100">
        
        {/* Header */}
        <header className="border-b-2 border-blue-600 pb-6 mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">PARTH ARORA</h1>
            <h2 className="text-xl font-semibold text-blue-600 mt-1">Cyber Security (Blue Team) | Entry-Level Professional</h2>
          </div>
          <div className="text-right text-sm space-y-1 text-gray-600">
            <div className="flex items-center justify-end gap-2">
              <span>8700383626</span>
              <Phone className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex items-center justify-end gap-2">
              <span>pathxcore@gmail.com</span>
              <Mail className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex items-center justify-end gap-2 text-xs">
              <span className="max-w-[200px]">Bharat City, Teela Shahbajpur, Loni, Ghaziabad, UP, India</span>
              <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-3 gap-8">
          {/* Main Content (Left 2/3) */}
          <div className="col-span-2 space-y-8">
            
            {/* Professional Summary */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-3 mb-3 uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Professional Summary
              </h3>
              <p className="text-gray-700 leading-relaxed text-sm">
                Dedicated and self-motivated Cyber Security enthusiast with a primary focus on <strong>Blue Team operations</strong> (Defensive Security). 
                Possess hands-on experience with industry-standard security tools, Linux environments, and networking fundamentals. 
                Currently contributing to an international firm while actively integrating <strong>Artificial Intelligence</strong> to architect modern, 
                AI-driven cyber defense strategies.
              </p>
            </section>

            {/* Experience */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-3 mb-4 uppercase tracking-wider flex items-center gap-2">
                <Terminal className="w-5 h-5 text-blue-600" />
                Experience
              </h3>
              
              <div className="space-y-6">
                <div className="relative pl-4 border-l border-gray-200">
                  <div className="absolute -left-[5px] top-1 w-[9px] h-[9px] bg-blue-600 rounded-full"></div>
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-gray-900 text-base">QA Tester / Cyber Security Engineer</h4>
                    <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded text-gray-600 uppercase">Present</span>
                  </div>
                  <div className="text-sm text-blue-600 font-medium italic">Techsolace</div>
                  <ul className="mt-2 text-sm text-gray-700 space-y-1 list-disc ml-4">
                    <li>Performing rigorous security testing and QA for web and mobile applications.</li>
                    <li>Conducting vulnerability assessments and ensuring secure deployment workflows.</li>
                    <li>Identifying UI/UX inconsistencies and technical bugs to ensure optimal deployment quality.</li>
                  </ul>
                </div>

                <div className="relative pl-4 border-l border-gray-200">
                  <div className="absolute -left-[5px] top-1 w-[9px] h-[9px] bg-blue-600 rounded-full"></div>
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-gray-900 text-base">Cyber Security Trainee</h4>
                    <span className="text-xs font-semibold text-gray-500 uppercase">Remote / Boston, USA</span>
                  </div>
                  <div className="text-sm text-blue-600 font-medium italic">Spinnaker Analytics</div>
                  <ul className="mt-2 text-sm text-gray-700 space-y-1 list-disc ml-4">
                    <li>Collaborating on enterprise-level security tasks in an international corporate framework.</li>
                    <li>Learning risk assessment workflows and defensive posture monitoring.</li>
                    <li>Gaining exposure to global security standards and collaborative technical operations.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Projects */}
            <section>
              <h3 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-3 mb-4 uppercase tracking-wider flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-600" />
                Featured Projects
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-800 text-sm">PixelMoviies</h4>
                    <ExternalLink className="w-3 h-3 text-blue-500" />
                  </div>
                  <p className="text-[11px] text-gray-600 italic mb-2">Web Application Testing & Deployment</p>
                  <p className="text-xs text-gray-700">Showcasing web architecture and deployment optimization.</p>
                </div>
                <div className="p-3 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-gray-800 text-sm">WinoraaGlobal</h4>
                    <ExternalLink className="w-3 h-3 text-blue-500" />
                  </div>
                  <p className="text-[11px] text-gray-600 italic mb-2">Corporate Digital Assets</p>
                  <p className="text-xs text-gray-700">Managing technical operations for global digital infrastructure.</p>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar (Right 1/3) */}
          <div className="space-y-8 h-full">
            
            {/* Technical Skills */}
            <section className="bg-gray-50 p-5 rounded-xl border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-600" />
                Technical Skills
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-[11px] font-bold text-blue-600 uppercase mb-1">Blue Team Tools</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Wireshark', 'Nmap', 'Zenmap', 'Burp Suite', 'Linux'].map(skill => (
                      <span key={skill} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-[10px] text-gray-700">{skill}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-blue-600 uppercase mb-1">Development</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['HTML5', 'CSS3', 'JavaScript', 'React Basics'].map(skill => (
                      <span key={skill} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-[10px] text-gray-700">{skill}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-blue-600 uppercase mb-1">Specializations</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Network Monitoring', 'Traffic Analysis', 'Incindent Detection', 'AI Defense'].map(skill => (
                      <span key={skill} className="px-2 py-0.5 bg-white border border-gray-200 rounded text-[10px] text-gray-700 font-medium">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="px-5">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                Education
              </h3>
              <div>
                <h4 className="text-xs font-bold text-gray-800">Senior Secondary (12th)</h4>
                <p className="text-xs text-gray-600">Commerce Stream</p>
                <p className="text-[10px] text-blue-600 font-medium mt-1">Foundational Business & Logic</p>
              </div>
            </section>

             {/* Strengths */}
             <section className="px-5">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Strengths</h3>
              <ul className="text-xs text-gray-700 space-y-2">
                <li className="flex gap-2">
                  <span className="text-blue-600">•</span>
                  <span>Disciplined Defensive Mindset</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">•</span>
                  <span>Rapid Technical Adaptability</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">•</span>
                  <span>Cross-Border Collaboration</span>
                </li>
              </ul>
            </section>

          </div>
        </div>

        {/* Footer / Status */}
        <footer className="mt-12 pt-6 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-medium italic">
          <span>Digitally Generated Portfolio CV - 2026</span>
          <span className="flex items-center gap-1">
             Security Verified <Shield className="w-3 h-3 text-green-500" />
          </span>
        </footer>

      </div>
    </div>
  );
};

export default CVViewer;
