
import React, { useState } from 'react';
import { MOCK_COMMUNES } from '../constants';
import { GlassCard } from './GlassCard';
import { MapPin, TrendingUp, Newspaper, ExternalLink, Navigation, Building2, BarChart3, Minimize2, Maximize2 } from 'lucide-react';

export const LiveMapGalleryView: React.FC = () => {
  const [selectedId, setSelectedId] = useState(MOCK_COMMUNES[0].id);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const selectedCommune = MOCK_COMMUNES.find(c => c.id === selectedId) || MOCK_COMMUNES[0];

  // Helper to construct the embed URL dynamically
  const getMapEmbedUrl = (name: string) => {
    // Basic embed URL that allows interaction. 
    // z=14 is zoom level.
    return `https://maps.google.com/maps?q=${encodeURIComponent(name + ', Santiago, Chile')}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  };

  const handleOpenNews = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden flex">
       
       {/* 1. MAP BACKGROUND LAYER */}
       <div className="absolute inset-0 z-0 bg-canvas-main">
           {/* 
              CSS Filter Magic: 
              Google Maps standard iframe is light/colorful.
              grayscale(100%) -> Makes it Black & White
              invert(90%) -> Turns White to Dark Grey (Dark Mode base)
              contrast(85%) -> Adjusts contrast for readability
           */}
           <iframe
             key={selectedId} // Force re-render on commune change to center map
             width="100%"
             height="100%"
             frameBorder="0"
             scrolling="no"
             marginHeight={0}
             marginWidth={0}
             src={getMapEmbedUrl(selectedCommune.name)}
             className="w-full h-full transition-opacity duration-700 opacity-0 animate-[fadeIn_1s_ease-out_forwards]"
             style={{ filter: 'grayscale(100%) invert(92%) contrast(83%) hue-rotate(180deg)' }}
             title="Live Map"
           />
           {/* Overlay gradient to blend edges */}
           <div className="absolute inset-0 pointer-events-none bg-radial-gradient from-transparent to-canvas-main/80" />
       </div>

       {/* 2. FLOATING UI - TOP NAV (Selector) */}
       <div className="absolute top-6 left-0 w-full z-20 px-4 flex justify-center">
          <div className="w-full max-w-7xl">
              <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2 justify-start px-2">
                 {MOCK_COMMUNES.map(c => (
                     <button
                        key={c.id}
                        onClick={() => setSelectedId(c.id)}
                        className={`
                            shrink-0 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 backdrop-blur-md border shadow-xl
                            ${selectedId === c.id 
                                ? 'bg-brand text-white border-brand scale-105' 
                                : 'bg-glass-dark/80 text-ink-muted border-glass-darkBorder hover:bg-glass-dark hover:text-ink-primary'
                            }
                        `}
                     >
                        {c.name}
                     </button>
                 ))}
              </div>
          </div>
       </div>

       {/* 3. FLOATING UI - LEFT PANEL (Stats & Summary) */}
       <div className={`absolute left-6 top-24 bottom-6 z-10 transition-all duration-500 ease-out flex flex-col gap-4 ${isSidebarCollapsed ? 'w-12 opacity-80' : 'w-80 md:w-96'}`}>
           
           {/* Collapse Toggle */}
           <button 
             onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
             className="self-start p-2 bg-glass-dark hover:bg-glass-darkHover border border-glass-darkBorder rounded-lg text-ink-primary backdrop-blur-xl shadow-lg transition-colors"
           >
              {isSidebarCollapsed ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
           </button>

           {!isSidebarCollapsed && (
             <>
                <GlassCard variant="dark" className="!p-6 flex-1 flex flex-col animate-slide-up bg-canvas-secondary/80">
                    <div className="mb-6">
                        <span className="text-[10px] text-brand font-bold uppercase tracking-[0.2em] mb-2 block">{selectedCommune.region}</span>
                        <h1 className="font-oswald text-4xl text-ink-primary uppercase leading-none mb-4">{selectedCommune.name}</h1>
                        <p className="text-sm text-ink-secondary leading-relaxed font-light">{selectedCommune.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="p-3 bg-glass-dark rounded-xl border border-glass-darkBorder">
                             <div className="flex items-center gap-2 mb-1 text-emerald-400">
                                 <TrendingUp size={14} />
                                 <span className="text-[10px] uppercase font-bold">Plusvalía</span>
                             </div>
                             <span className="text-xl font-light text-ink-primary">+{selectedCommune.growth}%</span>
                        </div>
                        <div className="p-3 bg-glass-dark rounded-xl border border-glass-darkBorder">
                             <div className="flex items-center gap-2 mb-1 text-brand">
                                 <Building2 size={14} />
                                 <span className="text-[10px] uppercase font-bold">Valor UF/m²</span>
                             </div>
                             <span className="text-xl font-light text-ink-primary">{selectedCommune.avgPrice}</span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 mb-4">
                        <h4 className="text-xs font-bold text-ink-muted uppercase tracking-wider mb-3 flex items-center gap-2">
                            <BarChart3 size={12} /> Highlights de Mercado
                        </h4>
                        <ul className="space-y-3">
                            {selectedCommune.marketHighlights.map((h, i) => (
                                <li key={i} className="flex gap-3 text-xs text-ink-secondary border-l-2 border-glass-darkBorder pl-3 hover:border-brand transition-colors">
                                    {h}
                                </li>
                            ))}
                        </ul>
                    </div>
                </GlassCard>

                <GlassCard variant="dark" className="!p-4 bg-brand/10 border-brand/20 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white shrink-0">
                             <Navigation size={14} />
                         </div>
                         <div>
                             <p className="text-[10px] font-bold text-brand uppercase tracking-wider">Modo Exploración</p>
                             <p className="text-xs text-ink-secondary">Haz zoom y muévete por el mapa para ver servicios y conectividad.</p>
                         </div>
                    </div>
                </GlassCard>
             </>
           )}
       </div>

       {/* 4. FLOATING UI - RIGHT/BOTTOM PANEL (News Ticker) */}
       {!isSidebarCollapsed && (
           <div className="absolute right-6 bottom-6 w-80 md:w-96 z-10 flex flex-col gap-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2 text-ink-primary">
                      <Newspaper size={16} className="text-brand" />
                      <span className="text-xs font-bold uppercase tracking-wider">Noticias en Tiempo Real</span>
                  </div>
                  <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-[9px] text-red-400 font-mono">LIVE</span>
                  </div>
              </div>

              {selectedCommune.news.length > 0 ? (
                  selectedCommune.news.map((news, idx) => (
                      <GlassCard 
                        key={idx} 
                        variant="dark" 
                        hoverEffect
                        onClick={() => handleOpenNews(news.url)}
                        className="!p-4 cursor-pointer bg-canvas-secondary/90 border-l-2 border-l-transparent hover:border-l-brand"
                      >
                          <div className="flex justify-between items-start mb-1">
                              <span className="text-[9px] font-bold text-ink-muted uppercase bg-glass-dark px-1.5 py-0.5 rounded">{news.source}</span>
                              <ExternalLink size={10} className="text-ink-muted" />
                          </div>
                          <h4 className="text-xs font-medium text-ink-primary leading-snug mb-1 hover:text-brand transition-colors">{news.title}</h4>
                          <span className="text-[9px] text-ink-muted">{news.date}</span>
                      </GlassCard>
                  ))
              ) : (
                  <GlassCard variant="dark" className="!p-4 text-center">
                      <span className="text-xs text-ink-muted">Sin noticias recientes.</span>
                  </GlassCard>
              )}
           </div>
       )}

    </div>
  );
};
