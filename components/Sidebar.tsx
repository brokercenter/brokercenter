
import React from 'react';
import { ViewState, UserRole } from '../types';
import { Map, Calculator, Users, Settings, Hexagon, CreditCard, FolderOpen, Home, LogOut, ShieldAlert, ScanLine, Globe } from 'lucide-react';

interface SidebarProps {
  activeView: ViewState;
  onChangeView: (view: ViewState) => void;
  onLogout?: () => void;
  userRole: UserRole | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onChangeView, onLogout, userRole }) => {
  
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => {
    const isActive = activeView === view;
    return (
      <button
        onClick={() => onChangeView(view)}
        className={`
          group relative flex items-center w-full p-4 mb-2 rounded-[16px] transition-all duration-300
          ${isActive 
            ? 'bg-glass-dark text-ink-primary border border-glass-darkBorder shadow-lg' 
            : 'text-ink-secondary hover:text-ink-primary hover:bg-glass-dark'
          }
        `}
      >
        <div className={`
          mr-4 transition-colors duration-300
          ${isActive ? 'text-brand' : 'text-ink-muted group-hover:text-ink-secondary'}
        `}>
          <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
        </div>
        <span className="text-sm font-medium tracking-wide">{label}</span>
        
        {/* Active Indicator - Executive Blue (Solid, No Glow) */}
        {isActive && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-brand rounded-r-md" />
        )}
      </button>
    );
  };

  const isAdmin = userRole === 'admin';

  return (
    <aside className="fixed left-0 top-0 h-screen w-72 p-6 flex flex-col z-50 bg-canvas-main/50 backdrop-blur-xl border-r border-glass-darkBorder">
      {/* Brand */}
      <div className="flex items-center gap-3 mb-12 pl-2">
        <div className="relative group">
            <Hexagon className="relative text-brand fill-brand/10" size={32} strokeWidth={1.5} />
        </div>
        <div className="flex flex-col">
            <span className="text-lg font-light tracking-[0.15em] text-ink-primary">CAPITAL</span>
            <span className="text-xs uppercase tracking-[0.25em] text-ink-muted">Growth</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        <NavItem view={ViewState.HOME} icon={Home} label="Inicio" />
        
        {/* Updated Navigation Structure */}
        <NavItem view={ViewState.LIVE_MAP} icon={Globe} label="Mapa Inmersivo" />
        <NavItem view={ViewState.PROJECTS_DRIVE} icon={FolderOpen} label="Proyectos" />
        <NavItem view={ViewState.CALCULATOR} icon={Calculator} label="Cotizador" />
        
        {/* CRM restricted to Admin only */}
        {isAdmin && (
            <NavItem view={ViewState.CRM} icon={Users} label="CRM & Pipeline" />
        )}
        
        <NavItem view={ViewState.RESERVATION} icon={CreditCard} label="Reservas" />
      </nav>

      {/* Footer */}
      <div className="mt-auto border-t border-glass-darkBorder pt-6 space-y-2">
        <button className="flex items-center w-full p-3 text-ink-secondary hover:text-ink-primary transition-colors rounded-xl hover:bg-glass-dark">
           <Settings size={18} className="mr-3" />
           <span className="text-sm">Configuración</span>
        </button>
        
        <div className={`flex items-center justify-between p-3 mt-4 rounded-2xl border transition-colors group ${isAdmin ? 'bg-brand/5 border-brand/20' : 'bg-glass-dark border-glass-darkBorder'}`}>
             <div className="flex items-center">
                 {isAdmin ? (
                   <div className="w-10 h-10 rounded-xl bg-brand border border-brand/50 flex items-center justify-center text-white shadow-lg shadow-brand/20">
                     <ShieldAlert size={18} />
                   </div>
                 ) : (
                   <div className="w-10 h-10 rounded-full bg-canvas-secondary border border-glass-darkBorder flex items-center justify-center text-xs font-bold text-brand shadow-inner">
                     AS
                   </div>
                 )}
                 
                 <div className="ml-3">
                     <p className={`text-xs font-bold ${isAdmin ? 'text-white' : 'text-ink-primary'}`}>
                        {isAdmin ? 'Administrador' : 'Asesor'}
                     </p>
                     <p className="text-[10px] text-ink-muted">
                        {isAdmin ? 'System Root' : 'Capital Growth'}
                     </p>
                 </div>
             </div>
             {onLogout && (
               <button 
                 onClick={onLogout}
                 className="text-ink-muted hover:text-red-400 transition-colors p-1"
                 title="Cerrar Sesión"
               >
                 <LogOut size={16} />
               </button>
             )}
        </div>
      </div>
    </aside>
  );
};
