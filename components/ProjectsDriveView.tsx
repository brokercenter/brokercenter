
import React from 'react';
import { GlassCard } from './GlassCard';
import { FolderOpen, ExternalLink, TrendingUp, ShieldCheck, Award, Lock, ArrowUpRight } from 'lucide-react';

export const ProjectsDriveView: React.FC = () => {
  const driveLinks = [
    {
      name: "La Florida",
      url: "https://drive.google.com/drive/folders/1DDISQiTyzev2AmB4caqstmumQZQHRI5Q?usp=sharing",
      tags: ["Metro L4", "Alta Demanda", "Servicios"]
    },
    {
      name: "La Cisterna",
      url: "https://drive.google.com/drive/folders/1jPejKF2PSwcgz1Am7CjrlP70LT_aV7Bc?usp=sharing",
      tags: ["Intermodal", "Ticket Bajo", "Upside"]
    },
    {
      name: "Santiago Centro",
      url: "https://drive.google.com/drive/folders/1P4UF-OhZcL61kdfHCd6Hb-hkcnJxoUXg?usp=sharing",
      tags: ["Cap Rate Alto", "Patrimonial", "Oportunidad"]
    },
    {
      name: "Ñuñoa",
      url: "https://drive.google.com/drive/folders/119nvBpzNfeqYGOUu3bTnbZc4VL0knYeQ?usp=sharing",
      tags: ["Vida de Barrio", "Metro L3/L6", "Residencial"]
    },
    {
      name: "Macul",
      url: "https://drive.google.com/drive/folders/1WYIaKoQfPPdjzmuCIX-SbDpUO0_Orfai?usp=sharing",
      tags: ["Emergente", "Universitario", "Plusvalía"]
    },
    {
      name: "Providencia",
      url: "https://drive.google.com/drive/folders/180_OjqgyCpv62TFLs4HRhjbh3svYakmW?usp=sharing",
      tags: ["Alta Demanda", "Patrimonio", "Conectividad"]
    },
    {
      name: "Las Condes",
      url: "https://drive.google.com/drive/folders/1h1MxmnwA3PWx7anj4HAmUU-q8dYt9CU5?usp=sharing",
      tags: ["Distrito Financiero", "Premium", "Rentabilidad"]
    },
    {
      name: "Vitacura",
      url: "https://drive.google.com/drive/folders/1cS8cZ8XSDl8zsC4wXrWFou2YJxhUYKma?usp=sharing",
      tags: ["Exclusividad", "Calidad de Vida", "AAA"]
    },
    {
      name: "Lo Barnechea",
      url: "https://drive.google.com/drive/folders/180iBZ5KAJOGpMkPOsOgyIbbCnX2F67Ji?usp=sharing",
      tags: ["Familiar", "Expansión", "Alto Patrimonio"]
    },
    {
      name: "Independencia",
      url: "https://drive.google.com/drive/folders/1FHYDWsPNiRDe79Pu7pN8Tcu8AM6eIpI9?usp=sharing",
      tags: ["Sector Salud", "Metro L3", "Alta Demanda"]
    },
    {
      name: "Conchalí",
      url: "https://drive.google.com/drive/folders/1o5c-i9wkCZ3Bj3B845gVoREYVeIvNduk?usp=sharing",
      tags: ["Ticket Bajo", "Metro L3", "Alto Crecimiento"]
    },
    {
      name: "Viña del Mar",
      url: "https://drive.google.com/drive/folders/16diUxE2-505gMlEfR3aokIZbuoVEw11U?usp=sharing",
      tags: ["Segunda Vivienda", "Turismo", "Costa"]
    }
  ];

  const handleCardClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="animate-fade-in h-full flex flex-col space-y-8">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-glass-darkBorder pb-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
             <div className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest bg-brand text-white shadow-lg shadow-brand/20">
                Proyectos de Selección
             </div>
          </div>
          <h1 className="text-4xl font-light text-ink-primary mb-4 leading-tight">
            Portafolio de Inversión Estratégica
          </h1>
          <p className="text-ink-secondary text-sm leading-relaxed max-w-2xl">
            Esta selección representa el <strong>"Top rentables"</strong> de nuestro ecosistema. Cada carpeta digital contiene proyectos filtrados rigurosamente por nuestro comité de inversión, garantizando activos que superan el promedio del mercado.
          </p>
        </div>
        
        {/* Quick Stats / Badges */}
        <div className="flex gap-4">
             <GlassCard variant="dark" className="!p-3 flex flex-col items-center justify-center w-24 h-24 text-center">
                 <ShieldCheck size={24} className="text-emerald-400 mb-2" />
                 <span className="text-[10px] text-ink-secondary leading-tight">Validación<br/>Legal</span>
             </GlassCard>
             <GlassCard variant="dark" className="!p-3 flex flex-col items-center justify-center w-24 h-24 text-center">
                 <Award size={24} className="text-amber-400 mb-2" />
                 <span className="text-[10px] text-ink-secondary leading-tight">Inmobiliarias<br/>AAA</span>
             </GlassCard>
        </div>
      </div>

      {/* Value Proposition Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-xl border border-glass-darkBorder bg-glass-dark/30 flex items-start gap-3">
              <TrendingUp size={20} className="text-brand shrink-0 mt-1" />
              <div>
                  <h3 className="text-sm font-medium text-ink-primary mb-1">Rentabilidad Superior</h3>
                  <p className="text-xs text-ink-muted">Proyectos seleccionados por su alto Cap Rate y potencial de plusvalía a corto plazo.</p>
              </div>
          </div>
          <div className="p-4 rounded-xl border border-glass-darkBorder bg-glass-dark/30 flex items-start gap-3">
              <Award size={20} className="text-brand shrink-0 mt-1" />
              <div>
                  <h3 className="text-sm font-medium text-ink-primary mb-1">Track Record</h3>
                  <p className="text-xs text-ink-muted">Solo trabajamos con desarrolladoras con historial impecable de entrega y post-venta.</p>
              </div>
          </div>
          <div className="p-4 rounded-xl border border-glass-darkBorder bg-glass-dark/30 flex items-start gap-3">
              <Lock size={20} className="text-brand shrink-0 mt-1" />
              <div>
                  <h3 className="text-sm font-medium text-ink-primary mb-1">Condiciones Preferentes</h3>
                  <p className="text-xs text-ink-muted">Acceso a unidades con bono pie, descuentos exclusivos y facilidades de pago.</p>
              </div>
          </div>
      </div>

      {/* Drive Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-4">
          {driveLinks.map((drive, idx) => (
             <GlassCard 
                key={idx} 
                variant="dark" 
                hoverEffect
                onClick={() => handleCardClick(drive.url)}
                className="group !p-0 overflow-hidden flex flex-col h-56 border-t-4 border-t-brand cursor-pointer"
             >
                <div className="p-8 flex-1 flex flex-col items-center justify-center relative z-10">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-gradient-to-b from-brand/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="w-16 h-16 rounded-2xl bg-glass-dark border border-glass-darkBorder flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                        <FolderOpen size={32} className="text-ink-primary group-hover:text-brand transition-colors" />
                    </div>
                    
                    <h3 className="text-2xl font-oswald uppercase font-medium text-ink-primary mb-2 tracking-wide">
                        {drive.name}
                    </h3>
                    
                    <div className="flex gap-2">
                        {drive.tags.map(tag => (
                            <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-glass-darkBorder text-ink-secondary">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer Action Visual - Now part of the clickable card */}
                <div 
                   className="relative z-20 bg-canvas-secondary border-t border-glass-darkBorder p-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-ink-muted group-hover:text-white group-hover:bg-brand transition-all duration-300"
                >
                   <span>Acceder a Carpeta</span>
                   <ArrowUpRight size={14} />
                </div>
             </GlassCard>
          ))}

          {/* Coming Soon Card */}
          <div className="h-56 rounded-[20px] border border-dashed border-glass-darkBorder flex flex-col items-center justify-center p-8 opacity-50 select-none">
               <span className="text-xs font-bold uppercase tracking-widest text-ink-muted mb-2">Próximamente</span>
               <p className="text-sm text-ink-secondary text-center">Nuevas comunas en proceso de evaluación.</p>
          </div>
      </div>

    </div>
  );
};
