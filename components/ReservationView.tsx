
import React from 'react';
import { GlassCard } from './GlassCard';
import { AlertCircle, FileText, CheckCircle2, Clock, ShieldCheck, ExternalLink, CreditCard, FileCheck } from 'lucide-react';

export const ReservationView: React.FC = () => {
  const documents = [
    {
      title: "3 Últimas liquidaciones",
      desc: "Acreditar renta mensual estable.",
      required: true
    },
    {
      title: "Carpeta Tributaria / Balance",
      desc: "Para independientes o socios.",
      required: true
    },
    {
      title: "Certificado AFP (12 cotiz.)",
      desc: "Con RUT de empleador.",
      required: true
    },
    {
      title: "Cédula de Identidad",
      desc: "Ambos lados, vigente.",
      required: true
    },
    {
      title: "Informe CMF (Deudas)",
      desc: "Obtener con Clave Única.",
      required: true
    }
  ];

  return (
    <div className="animate-fade-in space-y-8 h-full flex flex-col">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-light text-ink-primary mb-2">Formalización de Reserva</h1>
        <p className="text-ink-secondary font-light text-sm">Completa el proceso para bloquear tu unidad y comenzar el análisis financiero.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN (Info & Docs) */}
        <div className="lg:col-span-8 space-y-6">
            
            {/* Warning / Info Card */}
            <GlassCard variant="dark" className="bg-amber-500/5 border-amber-500/20 !p-6 relative overflow-hidden">
                <div className="flex gap-5 items-start">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center border border-amber-500/20 shrink-0 mt-1">
                        <AlertCircle className="text-amber-500" size={20} />
                    </div>
                    <div>
                        <h3 className="text-base font-medium text-ink-primary mb-2">Importante: Bloqueo de Unidad</h3>
                        <p className="text-sm text-ink-secondary leading-relaxed mb-4 max-w-2xl">
                            La reserva tiene como único fin <span className="text-amber-400 font-medium">bloquear la unidad seleccionada</span> mientras nuestro equipo realiza el análisis financiero para validar que la compra es viable para ti.
                        </p>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20">
                            <Clock size={12} className="text-amber-500" />
                            <span className="text-xs font-medium text-amber-200">Devolución en 10 días hábiles en caso de rechazo o desistimiento</span>
                        </div>
                    </div>
                </div>
            </GlassCard>

            {/* Documentation Section (List View) */}
            <GlassCard variant="dark" className="!p-0 overflow-hidden flex flex-col">
                <div className="p-6 border-b border-glass-darkBorder bg-canvas-secondary/20 flex items-center gap-4">
                     <div className="w-10 h-10 rounded-xl bg-canvas-main border border-glass-darkBorder flex items-center justify-center shadow-lg group">
                         <FileCheck size={18} className="text-brand group-hover:scale-110 transition-transform" />
                     </div>
                     <div>
                        <h3 className="text-lg font-medium text-ink-primary">Carpeta Digital</h3>
                        <p className="text-xs text-ink-muted">Documentación requerida para evaluación.</p>
                     </div>
                </div>
                
                <div className="p-6">
                    <div className="space-y-2">
                        {documents.map((doc, idx) => (
                            <div 
                                key={idx} 
                                className="group flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-glass-darkBorder hover:bg-glass-dark transition-all duration-300 cursor-default"
                            >
                                <div className="w-10 h-10 rounded-full bg-glass-dark border border-glass-darkBorder flex items-center justify-center shrink-0 group-hover:bg-brand/10 group-hover:border-brand/30 transition-colors duration-300">
                                    <CheckCircle2 size={18} className="text-ink-muted group-hover:text-brand transition-colors duration-300" />
                                </div>
                                
                                <div className="flex-1">
                                    <h4 className="text-sm font-medium text-ink-primary group-hover:text-white transition-colors duration-300">{doc.title}</h4>
                                    <p className="text-xs text-ink-muted group-hover:text-ink-secondary transition-colors duration-300">{doc.desc}</p>
                                </div>

                                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-2 group-hover:translate-x-0">
                                     <FileText size={16} className="text-brand" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </GlassCard>

        </div>

        {/* RIGHT COLUMN (Payment Action) */}
        <div className="lg:col-span-4">
             <GlassCard variant="dark" className="!p-8 h-full min-h-[500px] flex flex-col justify-between relative bg-gradient-to-b from-glass-dark to-[#0B1221]">
                  
                  {/* Visual Decoration */}
                  <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                      <CreditCard size={120} />
                  </div>

                  <div className="relative z-10 text-center space-y-6 pt-8">
                       <div className="w-20 h-20 mx-auto rounded-3xl bg-glass-dark border border-glass-darkBorder shadow-2xl flex items-center justify-center mb-6 relative group">
                           <div className="absolute inset-0 bg-brand/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                           <CreditCard size={32} className="text-ink-primary relative z-10" />
                       </div>
                       
                       <div>
                           <h2 className="text-2xl font-medium text-ink-primary mb-2">Realizar reserva</h2>
                           <p className="text-xs text-ink-muted">Gestionado de forma segura vía Webpay</p>
                       </div>
                  </div>

                  <div className="flex-1 flex flex-col justify-center space-y-4 my-8">
                       <div className="bg-canvas-main/50 rounded-xl p-4 border border-glass-darkBorder">
                           <div className="flex justify-between items-center mb-1">
                               <span className="text-xs text-ink-muted">Monto Reserva</span>
                               <span className="text-lg font-medium text-ink-primary">$100.000 <span className="text-[10px] text-ink-muted">CLP</span></span>
                           </div>
                           <div className="w-full h-[1px] bg-glass-darkBorder my-3" />
                           <div className="flex justify-between items-center">
                               <span className="text-xs text-ink-muted">Concepto</span>
                               <span className="text-xs text-ink-primary text-right">Análisis Financiero</span>
                           </div>
                       </div>
                  </div>

                  <div className="space-y-4">
                      <a 
                        href="https://www.webpay.cl/form-pay/28636" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full bg-brand hover:bg-brand-hover text-white py-4 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand/20 hover:shadow-brand/40 group"
                      >
                          Ir a Webpay
                          <ExternalLink size={16} className="group-hover:translate-x-0.5 transition-transform" />
                      </a>
                      
                      <div className="flex justify-center gap-3 opacity-30">
                          <div className="w-10 h-6 bg-white rounded flex items-center justify-center"></div>
                          <div className="w-10 h-6 bg-white rounded flex items-center justify-center"></div>
                          <div className="w-10 h-6 bg-white rounded flex items-center justify-center"></div>
                      </div>
                  </div>

                  {/* Security Badge */}
                  <div className="mt-8 pt-6 border-t border-glass-darkBorder flex gap-3 items-start">
                      <ShieldCheck size={16} className="text-brand shrink-0 mt-0.5" />
                      <p className="text-[10px] text-ink-muted leading-relaxed text-left">
                          <strong className="text-ink-secondary">Tus datos están protegidos.</strong> Capital Inteligente utiliza estándares bancarios de encriptación para asegurar tu información sensible.
                      </p>
                  </div>
             </GlassCard>
        </div>

      </div>
    </div>
  );
};
