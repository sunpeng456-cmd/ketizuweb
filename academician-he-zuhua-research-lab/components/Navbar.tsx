
import React from 'react';
import { Menu, X, Microscope, LogIn, User } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage, isAdmin }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'PI Profile', value: 'pi' },
    { label: 'Research', value: 'research' },
    { label: 'Team', value: 'team' },
    { label: 'Gallery', value: 'gallery' },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setActivePage('home')}>
              <Microscope className="h-8 w-8 text-sky-600 mr-2" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-slate-800">He Zuhua Lab</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">Plant Immunity Research</span>
              </div>
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => setActivePage(link.value)}
                className={`text-sm font-medium transition-colors hover:text-sky-600 ${
                  activePage === link.value ? 'text-sky-600 border-b-2 border-sky-600' : 'text-slate-600'
                } py-2`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => setActivePage('admin')}
              className={`flex items-center text-sm font-medium px-4 py-2 rounded-full transition-all ${
                isAdmin 
                  ? 'bg-sky-50 text-sky-700 border border-sky-200' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {isAdmin ? <User className="w-4 h-4 mr-2" /> : <LogIn className="w-4 h-4 mr-2" />}
              {isAdmin ? 'Admin Console' : 'Admin Login'}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 pb-4 shadow-lg">
          <div className="pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  setActivePage(link.value);
                  setIsOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 text-base font-medium ${
                  activePage === link.value ? 'bg-sky-50 text-sky-600' : 'text-slate-600'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => {
                setActivePage('admin');
                setIsOpen(false);
              }}
              className="block w-full text-left px-4 py-3 text-base font-medium text-slate-600 hover:bg-slate-50"
            >
              {isAdmin ? 'Admin Console' : 'Admin Login'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
