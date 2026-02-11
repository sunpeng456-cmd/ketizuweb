
import React from 'react';
import Hero from './Hero';
import { NEWS_ITEMS } from '../constants';
import { Calendar, ArrowRight, Beaker, Sprout, ShieldCheck } from 'lucide-react';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col space-y-20 pb-20">
      <Hero onLearnMore={onNavigate} />

      {/* News Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Latest Updates</h2>
            <div className="h-1 w-20 bg-sky-600 mt-2"></div>
          </div>
          <button className="text-sky-600 font-semibold flex items-center hover:text-sky-700">
            View News Archive <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {NEWS_ITEMS.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-2 mb-4">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  item.tag === 'Research' ? 'bg-green-100 text-green-700' : 
                  item.tag === 'Award' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'
                }`}>
                  {item.tag}
                </span>
                <div className="flex items-center text-xs text-slate-400">
                  <Calendar className="w-3 h-3 mr-1" />
                  {item.date}
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">{item.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-3 mb-4">{item.excerpt}</p>
              <button className="text-sky-600 text-sm font-bold hover:underline">Read more</button>
            </div>
          ))}
        </div>
      </section>

      {/* Laboratory Mission Icons */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center text-white">
              <div className="w-16 h-16 bg-sky-600/20 rounded-full flex items-center justify-center mb-6">
                <Beaker className="w-8 h-8 text-sky-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Scientific Rigor</h3>
              <p className="text-slate-400">Maintaining high standards in experimental design and data integrity in molecular biology.</p>
            </div>
            <div className="flex flex-col items-center text-white">
              <div className="w-16 h-16 bg-sky-600/20 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-sky-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Crop Protection</h3>
              <p className="text-slate-400">Developing resilient varieties to defend against devastating pathogens like rice blast.</p>
            </div>
            <div className="flex flex-col items-center text-white">
              <div className="w-16 h-16 bg-sky-600/20 rounded-full flex items-center justify-center mb-6">
                <Sprout className="w-8 h-8 text-sky-400" />
              </div>
              <h3 className="text-xl font-bold mb-4">Global Impact</h3>
              <p className="text-slate-400">Contributing to food security and sustainable agricultural practices worldwide.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
