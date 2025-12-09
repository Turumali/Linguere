import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { UserRole } from './types';
import Dashboard from './pages/Dashboard';
import SOSPage from './pages/SOSPage';
import MapPage from './pages/MapPage';
import ChatPage from './pages/ChatPage';
import ProfilePage from './pages/ProfilePage';
import CalculatorMode from './pages/CalculatorMode';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import { Shield, Lock } from 'lucide-react';

// Context for App State (Role simulation)
export const AppContext = React.createContext<{
  role: UserRole;
  setRole: (role: UserRole) => void;
  discreetMode: boolean;
  setDiscreetMode: (val: boolean) => void;
}>({
  role: UserRole.VICTIM,
  setRole: () => {},
  discreetMode: false,
  setDiscreetMode: () => {},
});

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const hideNavPaths = ['/sos', '/discreet'];
  const showNav = !hideNavPaths.includes(location.pathname);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative">
      {location.pathname !== '/discreet' && <Header />}
      <main className="flex-1 overflow-y-auto pb-20 bg-gray-50">
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>(UserRole.VICTIM);
  const [discreetMode, setDiscreetMode] = useState<boolean>(false);

  // Effect to simulate initial load
  useEffect(() => {
    // Check if we should start in discreet mode (mock logic)
    const shouldBeDiscreet = localStorage.getItem('linguere_discreet') === 'true';
    if (shouldBeDiscreet) setDiscreetMode(true);
  }, []);

  if (discreetMode) {
    return (
      <AppContext.Provider value={{ role, setRole, discreetMode, setDiscreetMode }}>
        <CalculatorMode onUnlock={() => setDiscreetMode(false)} />
      </AppContext.Provider>
    );
  }

  return (
    <AppContext.Provider value={{ role, setRole, discreetMode, setDiscreetMode }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sos" element={<SOSPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;