
import React from 'react';
import { GlassCard } from './GlassCard';
import { TrendingUp, Users, Target, BarChart, ExternalLink, ArrowRight, ShieldCheck } from 'lucide-react';

export const HomeView: React.FC = () => {
  return (
    <div className="animate-fade-in flex flex-col gap-8">
      
      {/* Hero Section */}
      <GlassCard variant="dark" className="relative !p-12 overflow-hidden min-h-[400px] flex flex-col justify-center border-t-4 border-t-brand">
         {/* Background Elements */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 translate-x-1/4" />
         <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-canvas-secondary rounded-full blur-[80px] pointer-events-none translate-y-1/3 -translate-x-1/4" />
         
         <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-bold uppercase tracking-widest mb-6">
               <ShieldCheck size={14} />
               <span>Bussines Partner Oficial</span>
            </div>
            
            <h1 className="font-oswald text-6xl md:text-7xl font-light text-ink-primary leading-tight mb-6">
               El Equipo Comercial <span className="text-brand font-normal">#1</span> de <br/>
               Capital Inteligente
            </h1>
            
            <p className="text-xl text-ink-secondary font-light leading-relaxed max-w-2xl mb-8">
               Empresa pionera en la asesoría a inversionistas inmobiliarios que buscan aumentar su patrimonio a través de un análisis profundo de su contexto financiero actual.
            </p>

            <div className="flex flex-wrap gap-4">
               <a 
                 href="https://capitalinteligente.cl" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 text-ink-primary rounded-full border border-white/10 transition-all group"
               >
                 <span>Visitar CapitalInteligente.cl</span>
                 <ExternalLink size={16} className="text-ink-muted group-hover:text-white transition-colors" />
               </a>
            </div>
         </div>
      </GlassCard>

      {/* Value Proposition Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard variant="dark" hoverEffect className="group">
              <div className="w-12 h-12 rounded-xl bg-glass-dark border border-glass-darkBorder flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-brand/5">
                 <Target size={24} className="text-brand" />
              </div>
              <h3 className="text-xl font-oswald font-medium text-ink-primary mb-3">Estrategia a Medida</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                 No vendemos propiedades por vender. Analizamos tu capacidad de crédito, perfil de riesgo y objetivos a largo plazo para diseñar un plan de inversión personalizado.
              </p>
          </GlassCard>

          <GlassCard variant="dark" hoverEffect className="group">
              <div className="w-12 h-12 rounded-xl bg-glass-dark border border-glass-darkBorder flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-brand/5">
                 <BarChart size={24} className="text-emerald-400" />
              </div>
              <h3 className="text-xl font-oswald font-medium text-ink-primary mb-3">Contexto Financiero</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                 Entendemos que el mercado es dinámico. Utilizamos herramientas de proyección financiera avanzada para asegurar que tu inversión sea rentable y sostenible en el tiempo.
              </p>
          </GlassCard>

          <GlassCard variant="dark" hoverEffect className="group">
              <div className="w-12 h-12 rounded-xl bg-glass-dark border border-glass-darkBorder flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg shadow-brand/5">
                 <Users size={24} className="text-amber-400" />
              </div>
              <h3 className="text-xl font-oswald font-medium text-ink-primary mb-3">Respaldo Sólido</h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                 Al ser el equipo #1 de Capital Inteligente, accedes a negociaciones exclusivas, condiciones preferentes y el respaldo de la empresa líder en asesoría de inversión.
              </p>
          </GlassCard>
      </div>

      {/* Bottom CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-8 rounded-[24px] bg-gradient-to-br from-brand to-[#0B1221] flex flex-col justify-center text-white relative overflow-hidden group cursor-pointer shadow-2xl">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <TrendingUp size={120} />
              </div>
              <div className="relative z-10">
                  <span className="text-xs font-bold tracking-widest uppercase opacity-70 mb-2 block">Nuestro ecosistema</span>
                  <h2 className="text-3xl font-oswald mb-4">Comienza tu viaje de inversión</h2>
                  <div className="flex items-center gap-2 text-sm font-medium">
                      Explorar Oportunidades <ArrowRight size={16} />
                  </div>
              </div>
          </div>
          
          <div className="p-8 rounded-[24px] border border-glass-darkBorder bg-glass-dark flex items-center justify-between">
              <div>
                  <h2 className="text-2xl font-oswald text-ink-primary mb-2">¿Listo para simular?</h2>
                  <p className="text-sm text-ink-secondary max-w-sm">
                      Utiliza nuestro cotizador avanzado para proyectar rentabilidad, dividendos y crecimiento patrimonial.
                  </p>
              </div>
              <div className="w-16 h-16 rounded-full bg-canvas-secondary border border-glass-darkBorder flex items-center justify-center text-brand">
                  <BarChart size={24} />
              </div>
          </div>
      </div>

    </div>
  );
};
