
import React, { useState, useEffect } from 'react';
import { Microscope } from 'lucide-react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import PIProfile from './components/PIProfile';
import Research from './components/Research';
import Team from './components/Team';
import Gallery from './components/Gallery';
import AdminDashboard from './components/AdminDashboard';
import { Page, TeamMember } from './types';
import { INITIAL_TEAM } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(INITIAL_TEAM);

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'pi':
        return <PIProfile />;
      case 'research':
        return <Research />;
      case 'team':
        return <Team members={teamMembers} />;
      case 'gallery':
        return <Gallery />;
      case 'admin':
        if (!isAdmin) {
          return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
              <div className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100 text-center max-w-md w-full">
                <div className="w-20 h-20 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Microscope className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">Admin Portal</h2>
                <p className="text-slate-500 mb-8">Access restricted to lab administrators.</p>
                <button 
                  onClick={() => setIsAdmin(true)}
                  className="w-full py-3 bg-sky-600 text-white font-bold rounded-xl hover:bg-sky-700 transition-all transform hover:scale-[1.02]"
                >
                  Mock Login as Admin
                </button>
              </div>
            </div>
          );
        }
        return (
          <AdminDashboard 
            members={teamMembers} 
            onAddMember={(m) => setTeamMembers([...teamMembers, m])}
            onDeleteMember={(id) => setTeamMembers(teamMembers.filter(m => m.id !== id))}
            onLogout={() => {
              setIsAdmin(false);
              setCurrentPage('home');
            }}
          />
        );
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      <Navbar activePage={currentPage} setActivePage={setCurrentPage} isAdmin={isAdmin} />
      
      <main className="flex-grow animate-in fade-in duration-500">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <Microscope className="h-8 w-8 text-sky-600 mr-2" />
                <span className="text-xl font-bold tracking-tight text-slate-800 uppercase">He Zuhua Lab</span>
              </div>
              <p className="text-slate-500 max-w-md leading-relaxed">
                Dedicated to pioneering research in plant-microbe interactions and crop breeding for disease resistance to support a sustainable future for agriculture.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-widest text-xs">Resources</h4>
              <ul className="space-y-4 text-slate-600 text-sm">
                <li><button onClick={() => setCurrentPage('research')} className="hover:text-sky-600 transition-colors">Research Projects</button></li>
                <li><button onClick={() => setCurrentPage('gallery')} className="hover:text-sky-600 transition-colors">Lab Photo Gallery</button></li>
                <li><a href="#" className="hover:text-sky-600 transition-colors">Publication List</a></li>
                <li><a href="#" className="hover:text-sky-600 transition-colors">Member Intranet</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase text-sm tracking-widest text-xs">Contact</h4>
              <ul className="space-y-4 text-slate-600 text-sm">
                <li className="flex items-start">
                  <span className="text-sky-600 mr-2 font-bold">A:</span> 
                  300 Fenglin Road, Shanghai 200032, China
                </li>
                <li className="flex items-start">
                  <span className="text-sky-600 mr-2 font-bold">E:</span> 
                  zhhe@cemps.ac.cn
                </li>
                <li className="flex items-start">
                  <span className="text-sky-600 mr-2 font-bold">P:</span> 
                  +86 (021) 5492 4118
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
            <p>© {new Date().getFullYear()} He Zuhua Lab. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-sky-600">CAS Policy</a>
              <a href="#" className="hover:text-sky-600">Privacy Policy</a>
              <a href="#" className="hover:text-sky-600">Admin Login</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
