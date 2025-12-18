import React from 'react';
import { GlassCard } from './GlassCard';
import { MOCK_LEADS, CURRENCY_SYMBOL } from '../constants';
import { Lead } from '../types';
import { MoreHorizontal, Clock, DollarSign } from 'lucide-react';

const ColumnHeader: React.FC<{ title: string, count: number, active?: boolean }> = ({ title, count, active }) => (
  <div className="flex items-center justify-between mb-4 px-2">
    <div className="flex items-center gap-2">
      <div className={`w-2 h-2 rounded-full ${active ? 'bg-brand' : 'bg-ink-muted/50'}`} />
      <span className="text-sm font-medium text-ink-secondary uppercase tracking-wider">{title}</span>
    </div>
    <span className="text-xs text-ink-muted font-mono bg-glass-dark px-2 py-1 rounded-md border border-glass-darkBorder">{count}</span>
  </div>
);

const LeadCard: React.FC<{ lead: Lead }> = ({ lead }) => (
  <GlassCard 
    variant="dark"
    hoverEffect 
    className="mb-3 !p-4 group cursor-grab active:cursor-grabbing border-l-[3px] border-l-transparent hover:border-l-brand"
    noPadding={false}
  >
    <div className="flex justify-between items-start mb-2">
      <h4 className="text-sm font-medium text-ink-primary group-hover:text-brand transition-colors">{lead.name}</h4>
      <button className="text-ink-muted hover:text-ink-primary transition-colors">
        <MoreHorizontal size={14} />
      </button>
    </div>
    
    <div className="flex items-center text-xs text-ink-secondary mb-3">
       <span className="truncate">{lead.email}</span>
    </div>

    <div className="flex justify-between items-center border-t border-glass-darkBorder pt-3 mt-1">
      <div className="flex items-center gap-1 text-brand text-xs font-medium">
         <DollarSign size={10} />
         {CURRENCY_SYMBOL} {lead.budget.toLocaleString()}
      </div>
      <div className="flex items-center gap-1 text-ink-muted text-[10px]">
         <Clock size={10} />
         {lead.lastContact}
      </div>
    </div>
    
    {/* Priority Dot */}
    <div className={`absolute top-4 right-2 w-1.5 h-1.5 rounded-full ${
      lead.priority === 'high' ? 'bg-brand' : 
      lead.priority === 'medium' ? 'bg-ink-secondary' : 'bg-ink-muted/30'
    }`} />
  </GlassCard>
);

export const CrmView: React.FC = () => {
  const getLeadsByStage = (stage: Lead['stage']) => MOCK_LEADS.filter(l => l.stage === stage);

  const columns = [
    { id: 'new', title: 'Nuevos', leads: getLeadsByStage('new') },
    { id: 'contacted', title: 'Contactados', leads: getLeadsByStage('contacted') },
    { id: 'negotiation', title: 'Negociación', leads: getLeadsByStage('negotiation') },
    { id: 'closed', title: 'Cerrados', active: true, leads: getLeadsByStage('closed') },
  ];

  return (
    <div className="animate-fade-in h-full flex flex-col">
       <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-light text-ink-primary mb-2">Gestión de Clientes</h1>
          <p className="text-ink-secondary font-light text-sm">Pipeline de oportunidades activas.</p>
        </div>
        
        <GlassCard variant="white" className="!p-2 !rounded-xl flex items-center px-4 cursor-pointer hover:bg-white/90">
            <span className="text-sm text-ink-onWhite-primary font-bold">+ Nuevo Lead</span>
        </GlassCard>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 overflow-x-auto pb-4">
        {columns.map((col) => (
          <div key={col.id} className="min-w-[280px] flex flex-col h-full">
            <ColumnHeader title={col.title} count={col.leads.length} active={col.active} />
            <div className="flex-1 bg-glass-dark/20 rounded-2xl p-2 border border-glass-darkBorder backdrop-blur-sm">
               {col.leads.length > 0 ? (
                 col.leads.map(lead => <LeadCard key={lead.id} lead={lead} />)
               ) : (
                 <div className="h-24 flex items-center justify-center border-2 border-dashed border-glass-darkBorder rounded-xl">
                   <span className="text-xs text-ink-muted">Sin leads</span>
                 </div>
               )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};