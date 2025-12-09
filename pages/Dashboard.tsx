import React, { useContext } from 'react';
import { AppContext } from '../App';
import { UserRole } from '../types';
import { ShieldAlert, Users, Phone, FileText, ChevronRight, Activity, MapPin, Shield } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { role, setRole } = useContext(AppContext);

  return (
    <div className="p-4 space-y-6">
      {/* Simulation Toggle for Demo */}
      <div className="bg-yellow-50 border border-yellow-200 p-2 rounded-lg text-xs flex justify-between items-center mb-4">
        <span className="text-yellow-800 font-semibold">Simulation Rôle:</span>
        <select 
          value={role} 
          onChange={(e) => setRole(e.target.value as UserRole)}
          className="bg-white border border-yellow-300 rounded px-2 py-1 text-yellow-900"
        >
          <option value={UserRole.VICTIM}>Utilisatrice (Standard)</option>
          <option value={UserRole.PARENT}>Parent (Suivi Enfant)</option>
          <option value={UserRole.POLICE}>Police / Autorité</option>
        </select>
      </div>

      {role === UserRole.POLICE ? (
         <PoliceDashboard />
      ) : (
         <UserDashboard role={role} />
      )}
    </div>
  );
};

const UserDashboard: React.FC<{ role: UserRole }> = ({ role }) => {
  return (
    <>
      {/* Quick Status / Welcome */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-1">Bonjour, Awa</h2>
        <p className="text-indigo-100 opacity-90 text-sm mb-4">
          Votre sécurité est active. Vous êtes dans une zone sûre.
        </p>
        <div className="flex space-x-4">
            <div className="flex items-center space-x-2 bg-white/20 px-3 py-1.5 rounded-full text-xs backdrop-blur-sm">
                <ShieldAlert size={14} />
                <span>Protection active</span>
            </div>
             <div className="flex items-center space-x-2 bg-white/20 px-3 py-1.5 rounded-full text-xs backdrop-blur-sm">
                <Activity size={14} />
                <span>Batterie 85%</span>
            </div>
        </div>
      </div>

      {/* Module 1: VBG / Urgence */}
      <div>
        <h3 className="text-gray-800 font-bold text-lg mb-3 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-indigo-600" />
            Protection & Urgence
        </h3>
        <div className="grid grid-cols-2 gap-3">
            <DashboardCard 
                icon={<Phone className="text-white" size={24} />} 
                title="Appel 116" 
                subtitle="Ligne verte"
                color="bg-green-500"
            />
            <DashboardCard 
                icon={<ShieldAlert className="text-white" size={24} />} 
                title="Alerte VBG" 
                subtitle="Signalement discret"
                color="bg-orange-500"
            />
        </div>
      </div>

      {/* Module 2: Family / Geolocation */}
      <div>
        <h3 className="text-gray-800 font-bold text-lg mb-3 flex items-center">
            <Users className="w-5 h-5 mr-2 text-indigo-600" />
            Ma Tribu (Géolocalisation)
        </h3>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-gray-600">Membres de la famille</span>
                <span className="text-xs text-indigo-600 font-bold">Voir carte</span>
            </div>
            <div className="space-y-4">
                <FamilyMemberRow name="Moussa (Fils)" status="École - Zone Sûre" time="Il y a 2 min" isSafe={true} />
                <FamilyMemberRow name="Aminata (Mère)" status="Maison" time="Il y a 5 min" isSafe={true} />
            </div>
            <button className="w-full mt-4 py-2 border border-indigo-100 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50">
                Gérer les Zones de Sécurité
            </button>
        </div>
      </div>

      {/* Recent Activity / Advice */}
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
        <h4 className="font-bold text-blue-900 mb-2">Conseil du jour</h4>
        <p className="text-sm text-blue-800">
            En cas de sentiment d'insécurité, activez le mode "Escorte Virtuelle" pour partager votre trajet en temps réel avec vos proches.
        </p>
      </div>
    </>
  );
};

const PoliceDashboard: React.FC = () => {
    return (
        <div className="space-y-4">
             <div className="bg-gray-900 text-white p-4 rounded-xl shadow-lg">
                <h2 className="text-xl font-bold flex items-center">
                    <Shield className="mr-2 text-blue-400" /> 
                    Commandement Police
                </h2>
                <p className="text-gray-400 text-sm">Zone: Dakar Plateau</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-red-50 p-4 rounded-xl border border-red-100 text-center">
                    <span className="block text-3xl font-bold text-red-600">3</span>
                    <span className="text-sm text-red-800 font-medium">Alertes Critiques</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-gray-200 text-center shadow-sm">
                    <span className="block text-3xl font-bold text-gray-800">12</span>
                    <span className="text-sm text-gray-600 font-medium">Patrouilles Actives</span>
                </div>
            </div>

            <div>
                <h3 className="font-bold text-gray-800 mb-2">Alertes Récentes (Temps Réel)</h3>
                <div className="space-y-3">
                    <AlertCard 
                        type="VBG" 
                        location="Médina, Rue 6" 
                        time="Il y a 3 min" 
                        severity="high" 
                    />
                    <AlertCard 
                        type="FUGUE" 
                        location="Ouakam, Cité Comico" 
                        time="Il y a 12 min" 
                        severity="medium" 
                    />
                     <AlertCard 
                        type="SOS" 
                        location="Corniche Ouest" 
                        time="Il y a 25 min" 
                        severity="high" 
                    />
                </div>
            </div>
        </div>
    );
}

const DashboardCard: React.FC<{ icon: React.ReactNode; title: string; subtitle: string; color: string }> = ({ icon, title, subtitle, color }) => (
  <button className={`${color} p-4 rounded-xl shadow-md text-left w-full h-full flex flex-col justify-between min-h-[100px] hover:opacity-90 transition`}>
    <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mb-2 backdrop-blur-sm">
        {icon}
    </div>
    <div>
        <h4 className="text-white font-bold text-base leading-tight">{title}</h4>
        <p className="text-white/80 text-xs mt-1">{subtitle}</p>
    </div>
  </button>
);

const FamilyMemberRow: React.FC<{ name: string; status: string; time: string; isSafe: boolean }> = ({ name, status, time, isSafe }) => (
    <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition">
        <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden">
                <img src={`https://picsum.photos/seed/${name}/200`} alt={name} className="w-full h-full object-cover" />
            </div>
            <div>
                <p className="font-bold text-sm text-gray-900">{name}</p>
                <p className="text-xs text-green-600 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                    {status}
                </p>
            </div>
        </div>
        <div className="text-right">
            <p className="text-xs text-gray-400">{time}</p>
            <ChevronRight size={16} className="text-gray-300 ml-auto" />
        </div>
    </div>
);

const AlertCard: React.FC<{ type: string; location: string; time: string; severity: 'high' | 'medium' | 'low' }> = ({ type, location, time, severity }) => {
    const colors = {
        high: 'border-l-4 border-l-red-500 bg-red-50',
        medium: 'border-l-4 border-l-orange-500 bg-orange-50',
        low: 'border-l-4 border-l-yellow-500 bg-yellow-50',
    };

    return (
        <div className={`p-3 rounded-r-lg shadow-sm border border-gray-100 ${colors[severity]} flex justify-between items-center`}>
             <div>
                <div className="flex items-center space-x-2">
                    <span className="bg-white px-2 py-0.5 rounded text-xs font-bold border border-gray-200 shadow-sm">{type}</span>
                    <span className="text-xs text-gray-500">{time}</span>
                </div>
                <p className="font-semibold text-gray-800 text-sm mt-1 flex items-center">
                    <MapPin size={12} className="mr-1 text-gray-400" />
                    {location}
                </p>
            </div>
            <button className="bg-white border border-gray-200 text-xs px-3 py-1.5 rounded-lg font-medium shadow-sm">
                Intervenir
            </button>
        </div>
    )
}

export default Dashboard;