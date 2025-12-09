import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Phone, ShieldCheck } from 'lucide-react';

const SOSPage: React.FC = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState<number | null>(null);
  const [active, setActive] = useState(false);

  const handlePress = () => {
    setActive(true);
    setCountdown(5);
  };

  const handleCancel = () => {
    setActive(false);
    setCountdown(null);
  };

  useEffect(() => {
    let timer: any;
    if (active && countdown !== null && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      // Alert triggered
      // In real app: Send API request, SMS, and geolocation
      alert("ALERTE ENVOYÉE : Police, Famille et ONG informées !");
      setActive(false);
      setCountdown(null);
      navigate('/');
    }
    return () => clearTimeout(timer);
  }, [active, countdown, navigate]);

  return (
    <div className="h-screen bg-slate-900 flex flex-col items-center justify-between py-10 relative overflow-hidden z-50">
        {/* Background animation elements */}
        {active && (
             <div className="absolute inset-0 bg-red-600 opacity-20 animate-pulse z-0 pointer-events-none"></div>
        )}

      <button 
        onClick={() => navigate('/')} 
        className="absolute top-6 right-6 bg-white/20 p-2 rounded-full text-white backdrop-blur z-20"
      >
        <X size={24} />
      </button>

      <div className="text-center z-10 mt-10">
        <h1 className="text-3xl font-black text-white tracking-widest uppercase">
            {active ? 'ALERTE EN COURS' : 'MODE URGENCE'}
        </h1>
        <p className="text-slate-300 mt-2 max-w-xs mx-auto text-sm">
            {active 
                ? `Envoi des données de localisation et enregistrement audio dans ${countdown}s` 
                : "Appuyez longuement sur le bouton pour déclencher l'alerte silencieuse."}
        </p>
      </div>

      <div className="relative flex items-center justify-center z-10">
        {/* Ripple effects */}
        {!active && <div className="absolute w-64 h-64 bg-red-500 rounded-full opacity-20 animate-ripple"></div>}
        {active && <div className="absolute w-80 h-80 bg-red-600 rounded-full opacity-40 animate-ping"></div>}
        
        <button
          onClick={handlePress}
          className={`relative w-48 h-48 rounded-full shadow-2xl flex flex-col items-center justify-center transition-all duration-300 transform active:scale-95 ${
            active ? 'bg-red-600 scale-110' : 'bg-gradient-to-b from-red-500 to-red-700'
          }`}
        >
            <div className="text-white flex flex-col items-center">
                {active ? (
                     <span className="text-6xl font-black">{countdown}</span>
                ) : (
                    <>
                        <span className="text-4xl font-black">SOS</span>
                        <span className="text-xs uppercase mt-1 font-semibold opacity-80">Appuyer</span>
                    </>
                )}
            </div>
        </button>
      </div>

      <div className="w-full px-6 space-y-4 z-10 mb-8">
        {active ? (
             <button 
             onClick={handleCancel}
             className="w-full bg-white text-slate-900 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-gray-100"
           >
             ANNULER L'ALERTE
           </button>
        ) : (
            <>
                <div className="grid grid-cols-2 gap-4">
                    <button className="bg-slate-800 text-white p-4 rounded-xl flex flex-col items-center justify-center hover:bg-slate-700 transition border border-slate-700">
                        <Phone className="mb-2 text-green-400" />
                        <span className="text-xs font-bold">Police (17)</span>
                    </button>
                    <button className="bg-slate-800 text-white p-4 rounded-xl flex flex-col items-center justify-center hover:bg-slate-700 transition border border-slate-700">
                        <ShieldCheck className="mb-2 text-blue-400" />
                        <span className="text-xs font-bold">Ligne Verte (116)</span>
                    </button>
                </div>
                 <p className="text-xs text-center text-slate-500">
                    L'alerte envoie votre position GPS et un SMS crypté à vos contacts d'urgence.
                </p>
            </>
        )}
      </div>
    </div>
  );
};

export default SOSPage;