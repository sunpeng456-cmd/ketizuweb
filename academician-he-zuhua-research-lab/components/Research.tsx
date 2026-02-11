
import React from 'react';
import { Microscope, Target, Shovel, Dna, ExternalLink, FileText } from 'lucide-react';
import { PUBLICATIONS } from '../constants';

const Research: React.FC = () => {
  const areas = [
    {
      icon: <Target className="w-8 h-8 text-sky-600" />,
      title: "Molecular Mechanisms of Plant Immunity",
      description: "Exploring the signaling networks involved in PAMP-triggered immunity (PTI) and effector-triggered immunity (ETI) in rice."
    },
    {
      icon: <Dna className="w-8 h-8 text-sky-600" />,
      title: "Crop Broad-spectrum Resistance",
      description: "Identifying and cloning durable resistance genes against pathogens like Magnaporthe oryzae to reduce pesticide usage."
    },
    {
      icon: <Shovel className="w-8 h-8 text-sky-600" />,
      title: "Balance between Growth & Immunity",
      description: "Investigating the genetic trade-offs between grain yield and disease resistance to develop 'high-yield, high-resistance' varieties."
    },
    {
      icon: <Microscope className="w-8 h-8 text-sky-600" />,
      title: "Epigenetic Regulation of Defense",
      description: "Studying how chromatin remodeling and DNA methylation patterns influence the priming and memory of plant immune responses."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
      {/* Research Directions */}
      <section>
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Research Directions</h2>
          <div className="mt-4 max-w-2xl mx-auto h-1 bg-sky-600 rounded"></div>
          <p className="mt-4 text-xl text-slate-500">Understanding the complex molecular choreography of plant defense.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {areas.map((area, idx) => (
            <div key={idx} className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <div className="mb-6 bg-sky-50 w-16 h-16 flex items-center justify-center rounded-2xl group-hover:bg-sky-600 transition-colors">
                <div className="group-hover:text-white transition-colors">
                  {area.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{area.title}</h3>
              <p className="text-slate-600 leading-relaxed">{area.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Publications Section */}
      <section>
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-slate-900 flex items-center">
            <FileText className="w-8 h-8 mr-3 text-sky-600" />
            Selected Publications
          </h2>
          <button className="text-sky-600 font-semibold hover:underline">Full List on Google Scholar</button>
        </div>

        <div className="space-y-4">
          {PUBLICATIONS.map((pub) => (
            <div key={pub.id} className="bg-white p-6 rounded-xl border border-slate-100 hover:border-sky-200 shadow-sm transition-all group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-grow">
                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors leading-snug">
                    {pub.title}
                  </h4>
                  <p className="text-slate-600 mt-1 italic">{pub.authors}</p>
                  <div className="flex items-center mt-2 space-x-3 text-sm">
                    <span className="font-bold text-slate-900">{pub.journal}</span>
                    <span className="text-slate-400">{pub.year}</span>
                    {pub.doi && (
                      <span className="text-slate-400">DOI: {pub.doi}</span>
                    )}
                  </div>
                </div>
                <button className="shrink-0 flex items-center text-sky-600 font-bold bg-sky-50 px-4 py-2 rounded-lg hover:bg-sky-600 hover:text-white transition-all">
                  PDF <ExternalLink className="ml-2 w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Highlight Backdrop */}
      <div className="mt-20 bg-slate-900 rounded-3xl overflow-hidden shadow-2xl">
        <div className="md:flex">
          <div className="md:w-1/2 p-12 flex flex-col justify-center">
            <span className="text-sky-400 font-bold tracking-widest uppercase text-sm mb-4">Science Spotlight</span>
            <h3 className="text-3xl font-bold text-white mb-6">Discovery of the Pigm Gene Cluster</h3>
            <p className="text-slate-300 text-lg mb-8">
              In a landmark study published in <i>Science</i>, our lab revealed how the Pigm gene cluster provides durable, broad-spectrum resistance to rice blast fungus while minimizing the fitness cost to yield.
            </p>
            <a href="#" className="inline-flex items-center text-sky-400 font-bold hover:text-sky-300">
              Read the Publication <Target className="ml-2 w-4 h-4" />
            </a>
          </div>
          <div className="md:w-1/2 relative min-h-[300px]">
            <img 
              src="https://images.unsplash.com/photo-1599423300746-b62533397364?q=80&w=800&h=600&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              alt="Rice Research"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent md:bg-gradient-to-l"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Research;
