
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { CalculatorView } from './components/CalculatorView';
import { CrmView } from './components/CrmView';
import { ReservationView } from './components/ReservationView';
import { ProjectsDriveView } from './components/ProjectsDriveView';
import { HomeView } from './components/HomeView';
import { LoginView } from './components/LoginView';
import { LiveMapGalleryView } from './components/LiveMapGalleryView';
import { Footer } from './components/Footer';
import { ViewState, UserRole } from './types';

function App() {
  // Authentication State
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [activeView, setActiveView] = useState<ViewState>(ViewState.HOME);

  const isAuthenticated = userRole !== null;

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
    setActiveView(ViewState.HOME);
  };

  const renderContent = () => {
    switch (activeView) {
      case ViewState.HOME:
        return <HomeView />;
      case ViewState.LIVE_MAP:
        return <LiveMapGalleryView />; 
      case ViewState.PROJECTS_DRIVE:
        return <ProjectsDriveView />; 
      case ViewState.CALCULATOR:
        return <CalculatorView />;
      case ViewState.CRM:
        // Security check: Only render CRM if admin
        return userRole === 'admin' ? <CrmView /> : <HomeView />;
      case ViewState.RESERVATION:
        return <ReservationView />;
      default:
        return <HomeView />;
    }
  };

  // 1. Guard Clause: If not authenticated, show Login View only
  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  // 2. Main Application Layout (Only accessible if authenticated)
  return (
    <div className="relative min-h-screen w-full bg-canvas-main text-ink-primary font-sans selection:bg-brand selection:text-canvas-main overflow-hidden">
      
      {/* Background Decor - Deep Silence */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02]"></div>
         {/* Minimal Ambient Depth - No bright colors */}
         <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-canvas-secondary rounded-full blur-[100px] pointer-events-none opacity-50" />
      </div>

      <div className="relative z-10 flex h-screen">
        <Sidebar 
          activeView={activeView} 
          onChangeView={setActiveView} 
          onLogout={handleLogout}
          userRole={userRole}
        />
        
        {/* Main Content Area - Updated for Footer Layout */}
        {/* Special Case for LIVE_MAP: It needs full height without padding/footer constraints to be immersive */}
        <main className={`flex-1 ml-72 h-screen overflow-y-auto custom-scrollbar flex flex-col relative z-0 ${activeView === ViewState.LIVE_MAP ? 'overflow-hidden' : ''}`}>
           
           {activeView === ViewState.LIVE_MAP ? (
               // Full Screen Layout for Map
               <div className="w-full h-full relative">
                   {renderContent()}
               </div>
           ) : (
               // Standard Layout for other views
               <>
                   <div className="flex-1 w-full max-w-7xl mx-auto p-8 mb-32">
                      {renderContent()}
                   </div>
                   <Footer />
               </>
           )}

        </main>
      </div>
    </div>
  );
}

export default App;
