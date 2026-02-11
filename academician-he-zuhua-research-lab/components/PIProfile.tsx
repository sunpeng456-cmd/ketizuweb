
import React from 'react';
import { Award, BookOpen, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { PI_HONORS } from '../constants';

const PIProfile: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="lg:flex lg:items-start lg:space-x-12">
        {/* Profile Sidebar */}
        <div className="lg:w-1/3 mb-12 lg:mb-0">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <img 
              src="https://picsum.photos/seed/prof-he/600/800" 
              alt="He Zuhua" 
              className="w-full h-auto object-cover aspect-[3/4]"
            />
            <div className="p-8">
              <h2 className="text-3xl font-bold text-slate-900">He Zuhua</h2>
              <p className="text-sky-600 font-semibold mb-4">Academician, CAS</p>
              <div className="space-y-4 text-slate-600">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-3 text-slate-400" />
                  <span>CEMPS, Shanghai, China</span>
                </div>
                <div className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-3 text-slate-400" />
                  <span>zhhe@cemps.ac.cn</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-sky-600 rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Award className="mr-2" /> Research Fields
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Plant Immunity', 'Resistance Signaling', 'Crop Improvement', 'Rice Blast Control', 'Epigenetics'].map(tag => (
                <span key={tag} className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium border border-white/30">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:w-2/3 space-y-12">
          {/* About */}
          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="w-8 h-8 bg-sky-100 text-sky-600 rounded-lg flex items-center justify-center mr-3">
                1
              </span>
              Academic Biography
            </h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              Academician He Zuhua is a preeminent scientist at the Center for Excellence in Molecular Plant Sciences (CEMPS), Chinese Academy of Sciences. He has dedicated his career to understanding how plants defend themselves against pathogens, particularly focusing on the molecular interplay between rice and rice blast fungus. His ground-breaking work on broad-spectrum resistance genes has significant implications for global sustainable agriculture.
            </p>
          </section>

          {/* Education */}
          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
               <GraduationCap className="w-6 h-6 mr-3 text-sky-600" />
               Education
            </h3>
            <div className="space-y-6 border-l-2 border-slate-100 ml-3 pl-8 relative">
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-sky-600 border-4 border-white"></div>
                <h4 className="font-bold text-slate-800">Ph.D. in Plant Pathology</h4>
                <p className="text-slate-500">Zhejiang University, 1993 - 1996</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-slate-300 border-4 border-white"></div>
                <h4 className="font-bold text-slate-800">B.S. in Agriculture</h4>
                <p className="text-slate-500">Zhejiang Agricultural University, 1980 - 1984</p>
              </div>
            </div>
          </section>

          {/* Experience */}
          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
               <Briefcase className="w-6 h-6 mr-3 text-sky-600" />
               Work Experience
            </h3>
            <div className="grid gap-4">
              {[
                { date: '2000 - Present', role: 'Principal Investigator', inst: 'Shanghai Institute of Plant Physiology and Ecology, CAS' },
                { date: '1997 - 2000', role: 'Postdoctoral Fellow', inst: 'Salk Institute for Biological Studies, USA' },
                { date: '1984 - 1993', role: 'Lecturer / Researcher', inst: 'Zhejiang Agricultural University' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:border-sky-200 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800">{item.role}</h4>
                      <p className="text-slate-500">{item.inst}</p>
                    </div>
                    <span className="bg-sky-50 text-sky-600 px-3 py-1 rounded-md text-sm font-semibold">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Honors */}
          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
               <Award className="w-6 h-6 mr-3 text-sky-600" />
               Honors & Awards
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PI_HONORS.map((honor, idx) => (
                <div key={idx} className="flex items-start p-4 bg-slate-50 rounded-lg border-l-4 border-sky-600">
                  <span className="font-bold text-sky-700 mr-4">{honor.year}</span>
                  <p className="text-slate-700 font-medium">{honor.title}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PIProfile;
