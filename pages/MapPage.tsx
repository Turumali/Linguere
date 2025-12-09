import React, { useState } from 'react';
import { MapPin, Navigation, Battery, Plus, Bell } from 'lucide-react';

const MapPage: React.FC = () => {
  // Mock data for map
  const [selectedMember, setSelectedMember] = useState(0);
  const members = [
    { id: 1, name: "Awa (Moi)", lat: 14.692, lng: -17.447, status: "En ligne", battery: 85, color: "bg-indigo-600" },
    { id: 2, name: "Moussa", lat: 14.695, lng: -17.449, status: "À l'école", battery: 42, color: "bg-green-500" },
    { id: 3, name: "Aminata", lat: 14.700, lng: -17.450, status: "Au travail", battery: 60, color: "bg-purple-500" },
  ];

  return (
    <div className="h-full flex flex-col relative">
        {/* Floating Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
            <button className="bg-white p-2 rounded-lg shadow-lg text-gray-700">
                <Navigation size={20} />
            </button>
             <button className="bg-white p-2 rounded-lg shadow-lg text-gray-700">
                <Bell size={20} />
            </button>
        </div>

      {/* Map Placeholder */}
      <div className="flex-1 bg-blue-100 relative overflow-hidden">
        {/* Fake Map Background using generic patterns or CSS */}
        <div className="absolute inset-0 opacity-20" style={{ 
            backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', 
            backgroundSize: '20px 20px' 
        }}></div>
        
        {/* Roads (CSS Art) */}
        <div className="absolute top-1/2 left-0 w-full h-4 bg-white/60 transform -rotate-12 border-y border-gray-300"></div>
        <div className="absolute top-0 left-1/2 h-full w-4 bg-white/60 transform rotate-45 border-x border-gray-300"></div>

        {/* Safe Zones */}
        <div className="absolute top-1/3 left-1/3 w-32 h-32 rounded-full border-2 border-green-500 bg-green-500/10 flex items-center justify-center">
            <span className="text-[10px] text-green-700 font-bold bg-white/80 px-1 rounded">Zone Sûre: École</span>
        </div>

        {/* Member Pins */}
        {members.map((m, idx) => (
             <div 
                key={m.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-500"
                style={{ top: `${40 + idx * 15}%`, left: `${50 + (idx % 2 === 0 ? -10 : 10)}%` }}
                onClick={() => setSelectedMember(idx)}
             >
                <div className={`w-12 h-12 rounded-full border-4 border-white shadow-lg ${m.color} flex items-center justify-center relative ${selectedMember === idx ? 'scale-125 z-20' : 'z-10'}`}>
                    <span className="text-white font-bold text-xs">{m.name.charAt(0)}</span>
                    {/* Pulse if selected */}
                    {selectedMember === idx && <div className={`absolute inset-0 rounded-full animate-ping ${m.color} opacity-30`}></div>}
                </div>
                <div className="mt-1 bg-white/90 backdrop-blur px-2 py-0.5 rounded text-[10px] font-bold text-center shadow-sm">
                    {m.name}
                </div>
             </div>
        ))}
      </div>

      {/* Bottom Sheet for Member Info */}
      <div className="bg-white rounded-t-3xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] p-6 z-20 -mt-6">
        <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
        
        <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
                <div className={`w-14 h-14 rounded-full ${members[selectedMember].color} flex items-center justify-center text-white text-xl font-bold shadow-md`}>
                     {members[selectedMember].name.charAt(0)}
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-900">{members[selectedMember].name}</h3>
                    <p className="text-sm text-gray-500 flex items-center">
                        <MapPin size={12} className="mr-1" />
                        {members[selectedMember].status}
                    </p>
                </div>
            </div>
            <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                <Battery size={16} />
                <span className="text-xs font-bold">{members[selectedMember].battery}%</span>
            </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
             <button className="border border-gray-200 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50">
                Historique
             </button>
             <button className="bg-indigo-600 text-white py-3 rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-md">
                Itinéraire
             </button>
        </div>
      </div>
    </div>
  );
};

export default MapPage;