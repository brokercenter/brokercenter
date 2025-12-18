
import React, { useState, useEffect, useRef } from 'react';
import { MOCK_COMMUNES } from '../constants';
import { ArrowRight, ArrowLeft, MapPin, X, TrendingUp, CheckCircle2, ImageOff, AlertCircle, Newspaper, ExternalLink } from 'lucide-react';
import { GlassCard } from './GlassCard';

// --- Stylized Map Fallback Component ---
// This renders a visual that looks like a Google Map when an image fails or is missing.
const MapFallback = ({ name }: { name: string }) => (
  <div className="w-full h-full bg-[#E5E7EB] relative overflow-hidden flex items-center justify-center">
     {/* Map Grid Pattern */}
     <div className="absolute inset-0 opacity-20" style={{
         backgroundImage: 'radial-gradient(#9CA3AF 1px, transparent 1px), radial-gradient(#9CA3AF 1px, transparent 1px)',
         backgroundSize: '20px 20px',
         backgroundPosition: '0 0, 10px 10px'
     }} />
     {/* Major Roads Pattern */}
     <div className="absolute inset-0 opacity-10" style={{
         backgroundImage: 'linear-gradient(45deg, #6B7280 1px, transparent 1px), linear-gradient(-45deg, #6B7280 1px, transparent 1px)',
         backgroundSize: '120px 120px'
     }} />
     
     {/* Map Pin Visual */}
     <div className="relative z-10 flex flex-col items-center animate-bounce">
         <div className="text-red-500 drop-shadow-xl filter drop-shadow-lg">
            <MapPin size={48} fill="currentColor" stroke="white" strokeWidth={2} />
         </div>
         <span className="bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-slate-700 shadow-md mt-2 border border-slate-200">
            {name}
         </span>
     </div>
     
     {/* Water/Park Decoration */}
     <div className="absolute top-10 right-[-50px] w-40 h-40 bg-blue-300/20 rounded-full blur-2xl" />
     <div className="absolute bottom-[-20px] left-10 w-60 h-60 bg-emerald-300/20 rounded-full blur-3xl" />
  </div>
);

// --- Safe Image Component ---
const SafeImage = ({ src, alt, className, style, ...props }: any) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={style}>
        <MapFallback name={alt} />
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className}
      style={style}
      onError={() => setHasError(true)}
      {...props}
    />
  );
};

export const ProjectView = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showDetail, setShowDetail] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const activeItem = MOCK_COMMUNES[activeIndex];
  
  const sidebarItems = [
     ...MOCK_COMMUNES.slice(activeIndex + 1),
     ...MOCK_COMMUNES.slice(0, activeIndex)
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % MOCK_COMMUNES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + MOCK_COMMUNES.length) % MOCK_COMMUNES.length);
  };

  const openMap = (url: string) => {
    window.open(url, '_blank');
  };

  const openNews = (url: string) => {
    // Links in constants.ts are now fully qualified search URLs
    window.open(url, '_blank');
  };

  useEffect(() => {
    if (listRef.current) {
        listRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeIndex]);

  // --- DETAIL OVERLAY ---
  if (showDetail) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 animate-fade-in">
        {/* Backdrop */}
        <div 
            className="absolute inset-0 bg-canvas-main/90 backdrop-blur-xl" 
            onClick={() => setShowDetail(false)}
        />
        
        {/* Modal Content */}
        <div className="relative w-full max-w-6xl h-full md:h-[90vh] bg-canvas-secondary border border-glass-darkBorder rounded-[32px] overflow-hidden flex flex-col shadow-2xl">
           
           {/* Close Button */}
           <button 
             onClick={() => setShowDetail(false)}
             className="absolute top-6 right-6 z-50 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md border border-white/10 transition-colors"
           >
             <X size={24} />
           </button>

           <div className="flex-1 overflow-y-auto custom-scrollbar">
             {/* Header Image */}
             <div className="relative h-[40vh] w-full bg-canvas-main">
                 <SafeImage src={activeItem.imageUrl} className="w-full h-full object-cover" alt={activeItem.name} />
                 <div className="absolute inset-0 bg-gradient-to-t from-canvas-secondary via-canvas-secondary/50 to-transparent" />
                 
                 <div className="absolute bottom-8 left-8 md:left-12">
                     <span className="text-brand font-medium tracking-[0.2em] uppercase text-sm border-l-2 border-brand pl-3 mb-2 block">
                         Información de Zona
                     </span>
                     <h2 className="font-oswald text-6xl md:text-8xl font-bold text-ink-primary uppercase leading-none drop-shadow-xl">
                         {activeItem.name}
                     </h2>
                 </div>
             </div>

             <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
                 
                 {/* Left Column: Analysis */}
                 <div className="lg:col-span-7 space-y-8">
                     <div>
                         <h3 className="text-2xl font-light text-ink-primary mb-4 flex items-center gap-3">
                            <TrendingUp className="text-brand" /> Análisis de Sector
                         </h3>
                         <p className="text-ink-secondary text-lg leading-relaxed font-light text-justify">
                            {activeItem.longDescription}
                         </p>
                     </div>

                     <div className="bg-glass-dark p-6 rounded-2xl border border-glass-darkBorder">
                         <h4 className="text-sm font-bold text-ink-muted uppercase tracking-wider mb-4">Highlights & Proyecciones</h4>
                         <ul className="space-y-4">
                            {activeItem.marketHighlights.map((highlight, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-brand shrink-0 mt-0.5" size={18} />
                                    <span className="text-ink-primary text-sm">{highlight}</span>
                                </li>
                            ))}
                         </ul>
                     </div>
                 </div>

                 {/* Right Column: Press & Maps (Replaces Brochures) */}
                 <div className="lg:col-span-5 flex flex-col gap-6">
                     
                     {/* Google Maps Card */}
                     <div 
                         onClick={() => openMap(activeItem.googleMapsUrl)}
                         className="relative h-48 rounded-2xl overflow-hidden cursor-pointer group border border-glass-darkBorder hover:border-brand/50 transition-all shadow-lg"
                     >
                        {/* Fake Map Background */}
                        <div className="absolute inset-0 bg-slate-800 opacity-50 grayscale group-hover:grayscale-0 transition-all bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Google_Maps_Logo_2020.svg/1024px-Google_Maps_Logo_2020.svg.png')] bg-center bg-no-repeat bg-[length:20%]" />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80" />
                        
                        <div className="absolute bottom-6 left-6 flex items-center gap-3">
                             <div className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                 <MapPin size={20} />
                             </div>
                             <div>
                                 <h4 className="text-white font-medium">Ver en Google Maps</h4>
                                 <p className="text-xs text-white/70">Explorar calles y servicios cercanos</p>
                             </div>
                        </div>
                     </div>

                     {/* News Section */}
                     <div>
                        <div className="flex items-center gap-2 mb-4 mt-2">
                            <Newspaper size={18} className="text-brand" />
                            <h3 className="text-lg font-light text-ink-primary">Prensa & Entorno</h3>
                        </div>
                        
                        <div className="space-y-3">
                            {activeItem.news && activeItem.news.length > 0 ? (
                                activeItem.news.map((item, idx) => (
                                    <div 
                                        key={idx}
                                        onClick={() => openNews(item.url)}
                                        className="p-4 bg-glass-dark hover:bg-glass-darkHover border border-glass-darkBorder rounded-xl cursor-pointer group transition-all"
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-[10px] font-bold text-brand uppercase tracking-wider">{item.source}</span>
                                            <ExternalLink size={12} className="text-ink-muted group-hover:text-ink-primary" />
                                        </div>
                                        <h4 className="text-sm font-medium text-ink-primary leading-tight mb-2 group-hover:text-brand transition-colors">
                                            {item.title}
                                        </h4>
                                        <span className="text-[10px] text-ink-muted">{item.date}</span>
                                    </div>
                                ))
                            ) : (
                                <div className="p-6 bg-glass-dark border border-glass-darkBorder rounded-xl text-center">
                                    <span className="text-xs text-ink-muted">No hay noticias recientes destacadas para esta zona.</span>
                                </div>
                            )}
                        </div>
                     </div>

                 </div>

             </div>
           </div>
        </div>
      </div>
    );
  }

  // --- MAIN VIEW ---
  return (
    <div className="flex w-full h-[calc(100vh-140px)] gap-6 animate-fade-in">
      
      {/* 1. HERO SECTION (Left) */}
      <div className="relative flex-[3] rounded-[32px] overflow-hidden group shadow-2xl border border-glass-darkBorder transition-all duration-500 bg-canvas-secondary">
        <div className="absolute inset-0">
           <SafeImage 
             key={activeItem.id} 
             src={activeItem.imageUrl} 
             alt={activeItem.name}
             className="w-full h-full object-cover animate-scale-in"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-canvas-main via-canvas-main/40 to-transparent opacity-90" />
           <div className="absolute inset-0 bg-gradient-to-r from-canvas-main/50 via-transparent to-transparent opacity-80" />
        </div>

        <div className="absolute bottom-0 left-0 w-full p-12 z-20 flex flex-col items-start justify-end h-full pointer-events-none">
           <div className="pointer-events-auto">
               <div className="overflow-hidden mb-4">
                   <span className="text-ink-secondary font-medium tracking-[0.2em] uppercase text-sm border-l-2 border-brand pl-3 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                     {activeItem.region}
                   </span>
               </div>

               <h1 className="font-oswald text-7xl xl:text-8xl 2xl:text-9xl font-bold text-ink-primary uppercase leading-[0.85] mb-6 animate-slide-up drop-shadow-2xl" style={{ animationDelay: '0.2s' }}>
                 {activeItem.name}
               </h1>

               <p className="text-ink-secondary/90 text-lg max-w-xl leading-relaxed mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                 {activeItem.description}
               </p>
               
               <button 
                  onClick={() => setShowDetail(true)}
                  className="flex items-center gap-3 bg-brand hover:bg-brand-hover text-white px-8 py-4 rounded-full transition-all duration-300 group shadow-lg shadow-brand/20 animate-slide-up cursor-pointer" 
                  style={{ animationDelay: '0.4s' }}
               >
                  <div className="bg-white/20 p-1 rounded-full">
                      <MapPin size={16} />
                  </div>
                  <span className="text-sm font-bold tracking-widest uppercase">Explorar Ubicación</span>
               </button>
           </div>
        </div>

        <div className="absolute bottom-12 right-12 z-30 flex items-center gap-8">
            <div className="flex gap-3">
                <button 
                    onClick={handlePrev} 
                    className="w-12 h-12 rounded-full border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all hover:scale-110 active:scale-95"
                >
                    <ArrowLeft size={20} />
                </button>
                <button 
                    onClick={handleNext} 
                    className="w-12 h-12 rounded-full border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all hover:scale-110 active:scale-95"
                >
                    <ArrowRight size={20} />
                </button>
            </div>
            
            <div className="flex items-center gap-4">
                <div className="w-48 h-[2px] bg-white/20 rounded-full overflow-hidden relative">
                   <div 
                        className="absolute left-0 top-0 h-full bg-brand transition-all duration-500 ease-out"
                        style={{ width: `${((activeIndex + 1) / MOCK_COMMUNES.length) * 100}%` }} 
                   /> 
                </div>
                <span className="text-4xl font-oswald font-bold text-white/40 tabular-nums">
                   {String(activeIndex + 1).padStart(2, '0')}
                </span>
            </div>
        </div>
      </div>

      {/* 2. PREVIEW LIST (Right) */}
      <div 
        ref={listRef}
        className="flex-1 flex flex-col gap-4 h-full overflow-y-auto custom-scrollbar pr-2 pb-2 scroll-smooth"
      >
         {sidebarItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setActiveIndex(MOCK_COMMUNES.findIndex(c => c.id === item.id))}
              className="relative w-full h-48 shrink-0 rounded-[24px] overflow-hidden cursor-pointer group border border-glass-darkBorder transition-all duration-300 hover:border-brand/50 hover:shadow-lg bg-canvas-secondary"
            >
               <SafeImage 
                 src={item.imageUrl} 
                 alt={item.name} 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
               
               <div className="absolute bottom-6 left-6 z-10">
                  <span className="text-[10px] text-brand font-bold uppercase tracking-wider mb-1 block translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {item.region}
                  </span>
                  <h3 className="font-oswald text-2xl font-bold text-ink-primary uppercase leading-none group-hover:text-white transition-colors">
                    {item.name}
                  </h3>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
};
