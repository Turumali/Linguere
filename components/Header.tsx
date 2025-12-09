import React, { useContext } from 'react';
import { EyeOff, Bell, Menu } from 'lucide-react';
import { AppContext } from '../App';

const Header: React.FC = () => {
  const { setDiscreetMode } = useContext(AppContext);

  return (
    <header className="bg-indigo-700 text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-indigo-700 font-bold text-xl">
          L
        </div>
        <div>
          <h1 className="font-bold text-lg leading-none">LINGUERE</h1>
          <p className="text-xs text-indigo-200">Protection & Sécurité</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button 
          onClick={() => setDiscreetMode(true)}
          className="flex flex-col items-center justify-center text-indigo-200 hover:text-white transition"
          aria-label="Mode Discret"
        >
          <EyeOff size={20} />
          <span className="text-[10px] uppercase font-semibold">Camouflage</span>
        </button>
        <button className="relative text-white">
            <Bell size={24} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">2</span>
        </button>
      </div>
    </header>
  );
};

export default Header;