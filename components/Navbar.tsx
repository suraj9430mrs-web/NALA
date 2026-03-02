
import React from 'react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'post' | 'tasks') => void;
  activeView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeView }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-2">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              NALA
            </span>
          </div>
          <div className="flex space-x-6 text-sm font-medium">
            <button 
              onClick={() => onNavigate('post')}
              className={`${activeView === 'post' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'} transition`}
            >
              Post Need
            </button>
            <button 
              onClick={() => onNavigate('tasks')}
              className={`${activeView === 'tasks' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'} transition`}
            >
              My Reliefs
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
