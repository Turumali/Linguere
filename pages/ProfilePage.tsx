import React from 'react';
import { User, Heart, Settings, FileText, LogOut } from 'lucide-react';

const ProfilePage: React.FC = () => {
  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-3xl font-bold border-4 border-white shadow-md">
            A
        </div>
        <div>
            <h2 className="text-xl font-bold text-gray-900">Awa Diop</h2>
            <p className="text-gray-500 text-sm">Dakar, Sénégal</p>
            <button className="text-indigo-600 text-xs font-semibold mt-1">Modifier profil</button>
        </div>
      </div>

      {/* Medical Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-red-50 p-3 border-b border-red-100 flex items-center">
            <Heart size={18} className="text-red-500 mr-2" />
            <span className="text-red-800 font-bold text-sm">Fiche Médicale (Urgence)</span>
        </div>
        <div className="p-4 space-y-2 text-sm">
            <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500">Groupe Sanguin</span>
                <span className="font-semibold text-gray-800">O+</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-2">
                <span className="text-gray-500">Allergies</span>
                <span className="font-semibold text-gray-800">Pénicilline, Arachides</span>
            </div>
            <div className="flex justify-between pb-2">
                <span className="text-gray-500">Contact Urgence</span>
                <span className="font-semibold text-gray-800">+221 77 123 45 67</span>
            </div>
        </div>
      </div>

      {/* Settings List */}
      <div className="space-y-2">
        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider ml-1">Paramètres</h3>
        
        <button className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:bg-gray-50 transition">
            <div className="flex items-center space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><User size={20} /></div>
                <span className="text-gray-700 font-medium">Gestion des contacts SOS</span>
            </div>
        </button>

         <button className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:bg-gray-50 transition">
            <div className="flex items-center space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><FileText size={20} /></div>
                <span className="text-gray-700 font-medium">Historique des incidents</span>
            </div>
        </button>

         <button className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:bg-gray-50 transition">
            <div className="flex items-center space-x-3">
                <div className="bg-gray-100 p-2 rounded-lg text-gray-600"><Settings size={20} /></div>
                <span className="text-gray-700 font-medium">Confidentialité & Données</span>
            </div>
        </button>
      </div>

      <button className="w-full flex items-center justify-center space-x-2 text-red-500 font-medium py-4">
        <LogOut size={18} />
        <span>Déconnexion</span>
      </button>
    </div>
  );
};

export default ProfilePage;