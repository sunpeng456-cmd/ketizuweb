
import React from 'react';
import { ArrowRight, Microscope, Sprout, Globe } from 'lucide-react';
import { Page } from '../types';

interface HeroProps {
  onLearnMore: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onLearnMore }) => {
  return (
    <div className="relative bg-white overflow-hidden border-b border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <svg
            className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>

          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Academician</span>{' '}
                <span className="block text-sky-600 xl:inline uppercase">He Zuhua (何祖华)</span>
              </h1>
              <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Leading the frontier of plant immunity and crop disease resistance. Our laboratory focuses on the molecular mechanisms that balance plant growth and defense to ensure global food security.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={() => onLearnMore('research')}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sky-600 hover:bg-sky-700 md:py-4 md:text-lg md:px-10"
                  >
                    Explore Research
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <button
                    onClick={() => onLearnMore('pi')}
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-sky-700 bg-sky-100 hover:bg-sky-200 md:py-4 md:text-lg md:px-10"
                  >
                    View PI Profile
                  </button>
                </div>
              </div>

              {/* Lab Stats / Quick Icons */}
              <div className="mt-12 grid grid-cols-3 gap-6 opacity-80">
                <div className="flex items-center space-x-2">
                  <Microscope className="text-sky-600 w-6 h-6" />
                  <span className="text-sm font-medium text-slate-600">State-of-the-art Lab</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Sprout className="text-sky-600 w-6 h-6" />
                  <span className="text-sm font-medium text-slate-600">Crop Resilience</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="text-sky-600 w-6 h-6" />
                  <span className="text-sm font-medium text-slate-600">Global Collaboration</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <img
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full grayscale hover:grayscale-0 transition-all duration-700"
          src="https://picsum.photos/seed/biology-rice/1200/800"
          alt="Research Field"
        />
      </div>
    </div>
  );
};

export default Hero;
