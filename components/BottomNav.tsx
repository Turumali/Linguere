import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MapPin, MessageCircle, User } from 'lucide-react';

const BottomNav: React.FC = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full space-y-1 ${
      isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
    }`;

  return (
    <nav className="h-20 bg-white border-t border-gray-200 flex justify-around items-center absolute bottom-0 w-full z-40 pb-2">
      <NavLink to="/" className={navClass}>
        <Home size={24} />
        <span className="text-xs font-medium">Accueil</span>
      </NavLink>
      <NavLink to="/map" className={navClass}>
        <MapPin size={24} />
        <span className="text-xs font-medium">Suivi</span>
      </NavLink>
      <div className="relative -top-6">
        <NavLink to="/sos" className="flex flex-col items-center">
            <div className="w-16 h-16 bg-red-600 rounded-full shadow-lg border-4 border-gray-50 flex items-center justify-center text-white animate-pulse">
                <span className="font-black text-xl">SOS</span>
            </div>
        </NavLink>
      </div>
      <NavLink to="/chat" className={navClass}>
        <MessageCircle size={24} />
        <span className="text-xs font-medium">Aide</span>
      </NavLink>
      <NavLink to="/profile" className={navClass}>
        <User size={24} />
        <span className="text-xs font-medium">Profil</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;