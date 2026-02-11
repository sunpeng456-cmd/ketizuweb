
import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import { TeamMember } from '../types';

interface TeamProps {
  members: TeamMember[];
}

const Team: React.FC<TeamProps> = ({ members }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Meet Our Team</h2>
        <p className="mt-4 text-xl text-slate-500">A diverse group of dedicated scientists pushing the boundaries of botany.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {members.map((member) => (
          <div 
            key={member.id} 
            className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
          >
            <div className="relative aspect-square overflow-hidden bg-slate-100">
              <img 
                src={member.photoUrl} 
                alt={member.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-sky-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                <button className="p-2 bg-white rounded-full text-sky-600 hover:bg-sky-50"><Mail className="w-5 h-5" /></button>
                <button className="p-2 bg-white rounded-full text-sky-600 hover:bg-sky-50"><Linkedin className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow text-center">
              <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
              <p className="text-sky-600 font-medium text-sm mb-4">{member.role}</p>
              <div className="mt-auto pt-4 border-t border-slate-50">
                <p className="text-xs text-slate-400 font-mono overflow-hidden text-ellipsis">{member.email}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Join the lab call to action */}
      <div className="mt-20 bg-sky-50 border border-sky-100 rounded-3xl p-10 text-center">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">Want to Join Us?</h3>
        <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
          We are always looking for motivated Postdocs and PhD students interested in plant immunity and molecular breeding. 
          Send your CV and research statement to Academician He Zuhua.
        </p>
        <button className="bg-sky-600 text-white px-8 py-3 rounded-full font-bold hover:bg-sky-700 transition-colors">
          Contact for Opportunities
        </button>
      </div>
    </div>
  );
};

export default Team;
