
import React, { useState } from 'react';
import { Hexagon, ArrowRight, Lock, AlertCircle, User, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { UserRole } from '../types';

interface LoginViewProps {
  onLogin: (role: UserRole) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>('asesor');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);

    // Simulate network delay for UX
    setTimeout(() => {
      const pass = password.trim();

      if (selectedRole === 'asesor' && pass === 'capital123') {
        onLogin('asesor');
      } else if (selectedRole === 'admin' && pass === 'admin123') {
        onLogin('admin');
      } else {
        setError(true);
        setIsLoading(false);
        // Clear password on error for better UX
        setPassword('');
      }
    }, 800);
  };

  const roles = [
    { 
      id: 'asesor', 
      label: 'Asesor', 
      subtitle: 'Equipo Comercial',
      icon: User 
    },
    { 
      id: 'admin', 
      label: 'Administrador', 
      subtitle: 'Gestión Global',
      icon: ShieldCheck 
    }
  ];

  return (
    <div className="relative min-h-screen w-full bg-canvas-main flex items-center justify-center overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>
         <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-brand/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
         <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-canvas-secondary/50 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-md px-4">
        <div className="text-center mb-8 animate-fade-in">
             <div className="flex items-center justify-center gap-3 mb-4">
                <div className="relative">
                    <Hexagon className="text-brand fill-brand/20" size={48} strokeWidth={1.5} />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Lock size={16} className="text-brand" />
                    </div>
                </div>
             </div>
             <h1 className="text-3xl font-oswald font-light text-ink-primary tracking-wide">CAPITAL GROWTH</h1>
             <p className="text-xs font-bold tracking-[0.3em] uppercase text-ink-muted mt-2">Acceso Restringido</p>
        </div>

        <GlassCard variant="dark" className="!p-8 border-t-4 border-t-brand shadow-2xl animate-slide-up">
            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Role Selection Grid */}
                <div>
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-ink-muted mb-3 block text-center">
                        Seleccione Perfil
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        {roles.map((role) => {
                            const isActive = selectedRole === role.id;
                            const Icon = role.icon;
                            
                            return (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => {
                                        setSelectedRole(role.id as UserRole);
                                        setError(false);
                                        setPassword(''); // Clear password when switching roles for security
                                    }}
                                    className={`
                                        relative flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 group
                                        ${isActive 
                                            ? 'bg-brand/10 border-brand shadow-[0_0_20px_rgba(31,60,136,0.15)]' 
                                            : 'bg-glass-dark border-glass-darkBorder hover:bg-glass-darkHover hover:border-glass-darkBorder/80'
                                        }
                                    `}
                                >
                                    {isActive && (
                                        <div className="absolute top-2 right-2 text-brand animate-scale-in">
                                            <CheckCircle2 size={12} />
                                        </div>
                                    )}
                                    <div className={`
                                        mb-2 p-2 rounded-full transition-colors duration-300
                                        ${isActive ? 'bg-brand text-white' : 'bg-glass-darkBorder/50 text-ink-muted group-hover:text-ink-secondary'}
                                    `}>
                                        <Icon size={20} />
                                    </div>
                                    <span className={`text-sm font-medium transition-colors ${isActive ? 'text-ink-primary' : 'text-ink-secondary'}`}>
                                        {role.label}
                                    </span>
                                    <span className="text-[9px] text-ink-muted mt-0.5">
                                        {role.subtitle}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Password Input */}
                <div className="animate-fade-in" key={selectedRole}> 
                    {/* Key forces re-render animation when role changes */}
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-ink-muted mb-2 block">
                        Contraseña de {selectedRole === 'admin' ? 'Administrador' : 'Asesor'}
                    </label>
                    <div className="relative group">
                        <input 
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError(false);
                            }}
                            className="w-full bg-glass-dark border border-glass-darkBorder rounded-xl px-4 py-3 pl-10 text-sm text-ink-primary focus:outline-none focus:border-brand focus:bg-glass-darkHover transition-all placeholder-ink-muted/50 tracking-widest"
                            placeholder="••••••••••••"
                            autoFocus
                        />
                        <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted group-focus-within:text-brand transition-colors" />
                    </div>
                </div>

                {error && (
                    <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 p-3 rounded-lg border border-red-400/20 animate-fade-in">
                        <AlertCircle size={14} />
                        <span>Credenciales incorrectas. Intente nuevamente.</span>
                    </div>
                )}

                <button 
                    type="submit"
                    disabled={isLoading || !password}
                    className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand/20 hover:shadow-brand/40 group mt-4"
                >
                    {isLoading ? (
                        <span className="animate-pulse">Autenticando...</span>
                    ) : (
                        <>
                            <span>Iniciar Sesión</span>
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </>
                    )}
                </button>
            </form>
            
            <div className="mt-8 text-center border-t border-glass-darkBorder pt-4">
                <p className="text-[10px] text-ink-muted leading-relaxed">
                    Acceso exclusivo para equipo interno.<br/>
                    IP registrada por seguridad.
                </p>
            </div>
        </GlassCard>
      </div>
    </div>
  );
};
