
import React, { useState } from 'react';
import { MOCK_COMMUNES } from '../constants';
import { GlassCard } from './GlassCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Area, AreaChart, XAxis, Tooltip } from 'recharts';
import { AlertCircle, TrendingUp, Shield, Wifi, ShoppingBag, BarChart3, Scan, Navigation } from 'lucide-react';

export const MarketRadarView: React.FC = () => {
  const [selectedId, setSelectedId] = useState(MOCK_COMMUNES[0].id);
  const selectedCommune = MOCK_COMMUNES.find(c => c.id === selectedId) || MOCK_COMMUNES[0];

  // Data for Radar Chart
  const radarData = [
    { subject: 'Rentabilidad', A: selectedCommune.scores.rentability, fullMark: 100 },
    { subject: 'Plusvalía', A: selectedCommune.scores.appreciation, fullMark: 100 },
    { subject: 'Conectividad', A: selectedCommune.scores.connectivity, fullMark: 100 },
    { subject: 'Servicios', A: selectedCommune.scores.services, fullMark: 100 },
    { subject: 'Seguridad', A: selectedCommune.scores.safety, fullMark: 100 },
  ];

  // Mock Trend Data for the mini area chart
  const trendData = [
    { name: '2020', val: 4000 },
    { name: '2021', val: 4200 },
    { name: '2022', val: 4100 },
    { name: '2023', val: 4500 },
    { name: '2024', val: selectedCommune.avgPrice * 50 }, // Approximation
  ];

  return (
    <div className="h-full flex flex-col animate-fade-in">
      
      {/* Header */}
      <div className="flex justify-between items-end mb-6">
         <div>
            <div className="flex items-center gap-2 mb-2">
                 <div className="px-2 py-0.5 bg-brand/10 border border-brand/20 rounded text-[10px] text-brand font-bold uppercase tracking-widest flex items-center gap-1">
                     <Scan size={12} />
                     <span>Market Intelligence</span>
                 </div>
            </div>
            <h1 className="text-3xl font-light text-ink-primary">Radar de Mercado</h1>
            <p className="text-sm text-ink-secondary">Análisis comparativo de indicadores clave por comuna.</p>
         </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
         
         {/* LEFT: Commune List */}
         <div className="lg:col-span-4 overflow-y-auto custom-scrollbar pr-2">
             <div className="space-y-3">
                 {MOCK_COMMUNES.map((commune) => (
                     <div 
                        key={commune.id}
                        onClick={() => setSelectedId(commune.id)}
                        className={`
                            group p-4 rounded-xl border cursor-pointer transition-all duration-300 relative overflow-hidden
                            ${selectedId === commune.id 
                                ? 'bg-glass-dark border-brand shadow-lg' 
                                : 'bg-canvas-secondary/30 border-glass-darkBorder hover:bg-glass-dark hover:border-glass-darkBorder/80'
                            }
                        `}
                     >
                        {selectedId === commune.id && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand" />
                        )}
                        
                        <div className="flex justify-between items-start mb-1">
                            <span className={`text-xs font-bold uppercase tracking-wider ${selectedId === commune.id ? 'text-brand' : 'text-ink-muted'}`}>
                                {commune.region}
                            </span>
                            {/* Mini Score Badge */}
                            <div className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${selectedId === commune.id ? 'bg-brand text-white' : 'bg-glass-darkBorder text-ink-muted'}`}>
                                {Math.round((commune.scores.rentability + commune.scores.appreciation)/2)} pts
                            </div>
                        </div>
                        
                        <h3 className={`text-lg font-oswald mb-1 ${selectedId === commune.id ? 'text-ink-primary' : 'text-ink-secondary group-hover:text-ink-primary'}`}>
                            {commune.name}
                        </h3>

                        <div className="flex gap-4 mt-2">
                            <div className="flex flex-col">
                                <span className="text-[9px] text-ink-muted uppercase">Precio Prom</span>
                                <span className="text-xs font-mono text-ink-secondary">{commune.avgPrice} UF/m²</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[9px] text-ink-muted uppercase">Plusvalía</span>
                                <span className={`text-xs font-mono ${commune.growth > 5 ? 'text-emerald-400' : 'text-ink-secondary'}`}>
                                    +{commune.growth}%
                                </span>
                            </div>
                        </div>
                     </div>
                 ))}
             </div>
         </div>

         {/* RIGHT: Radar & Analysis (The Innovation) */}
         <div className="lg:col-span-8 flex flex-col gap-6">
             
             {/* Main Dashboard Card */}
             <GlassCard variant="dark" className="flex-1 relative overflow-hidden !p-0 flex flex-col md:flex-row border-t-2 border-t-brand">
                 
                 {/* Background Grid Effect */}
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
                 <div className="absolute inset-0 bg-[linear-gradient(rgba(31,60,136,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(31,60,136,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />

                 {/* Radar Chart Section */}
                 <div className="flex-[2] p-6 relative flex flex-col items-center justify-center border-r border-glass-darkBorder/50">
                     <h3 className="absolute top-6 left-6 text-sm font-bold text-ink-muted uppercase tracking-widest flex items-center gap-2">
                        <Scan size={14} /> Perfil de Zona
                     </h3>
                     
                     <div className="w-full h-[300px] md:h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#6E7B8E', fontSize: 10, fontWeight: 'bold' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name={selectedCommune.name}
                                    dataKey="A"
                                    stroke="#1F3C88"
                                    strokeWidth={2}
                                    fill="#1F3C88"
                                    fillOpacity={0.4}
                                />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: '#0A1020', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#F2F6FA' }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                     </div>
                 </div>

                 {/* Metrics Sidebar */}
                 <div className="flex-1 bg-glass-dark/30 p-6 flex flex-col gap-6 backdrop-blur-sm z-10">
                     
                     <div className="space-y-4">
                         <div className="flex items-center gap-3">
                             <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                                 <TrendingUp size={18} />
                             </div>
                             <div>
                                 <span className="text-[10px] text-ink-muted uppercase block">Oportunidad</span>
                                 <span className="text-sm font-medium text-ink-primary">
                                     {selectedCommune.growth > 6 ? 'Alta Plusvalía' : 'Renta Estable'}
                                 </span>
                             </div>
                         </div>
                         
                         <div className="flex items-center gap-3">
                             <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                                 <Shield size={18} />
                             </div>
                             <div>
                                 <span className="text-[10px] text-ink-muted uppercase block">Seguridad</span>
                                 <span className="text-sm font-medium text-ink-primary">
                                     {selectedCommune.scores.safety > 80 ? 'Zona Blindada' : 'Estándar'}
                                 </span>
                             </div>
                         </div>

                         <div className="flex items-center gap-3">
                             <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                                 <Wifi size={18} />
                             </div>
                             <div>
                                 <span className="text-[10px] text-ink-muted uppercase block">Conectividad</span>
                                 <span className="text-sm font-medium text-ink-primary">
                                     {selectedCommune.scores.connectivity} / 100
                                 </span>
                             </div>
                         </div>
                     </div>

                     <div className="mt-auto pt-6 border-t border-glass-darkBorder">
                         <h4 className="text-[10px] text-ink-muted uppercase mb-3">Tendencia Valor UF/m²</h4>
                         <div className="h-20 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trendData}>
                                    <defs>
                                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#1F3C88" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#1F3C88" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <Area type="monotone" dataKey="val" stroke="#1F3C88" fillOpacity={1} fill="url(#colorVal)" />
                                </AreaChart>
                            </ResponsiveContainer>
                         </div>
                     </div>

                 </div>

             </GlassCard>

             {/* Bottom Insight Bar */}
             <div className="grid grid-cols-2 gap-6">
                 <GlassCard variant="dark" className="flex flex-col justify-center">
                     <span className="text-xs text-ink-secondary mb-1">Cap Rate Estimado</span>
                     <div className="flex items-end gap-2">
                         <span className="text-2xl font-light text-ink-primary">{(selectedCommune.scores.rentability / 20 + 2).toFixed(1)}%</span>
                         <span className="text-[10px] text-emerald-400 mb-1 flex items-center">
                             <TrendingUp size={10} className="mr-0.5" /> Anual
                         </span>
                     </div>
                 </GlassCard>
                 
                 <GlassCard variant="dark" className="flex flex-col justify-center">
                    <span className="text-xs text-ink-secondary mb-1">Velocidad de Arriendo</span>
                    <div className="flex items-end gap-2">
                         <span className="text-2xl font-light text-ink-primary">{selectedCommune.occupancy > 95 ? '< 15 días' : '< 30 días'}</span>
                         <span className="text-[10px] text-ink-muted mb-1">Promedio</span>
                     </div>
                 </GlassCard>
             </div>

         </div>
      </div>
    </div>
  );
};
