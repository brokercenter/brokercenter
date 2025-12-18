
import React from 'react';
import { Hexagon, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-glass-darkBorder bg-canvas-main mt-auto">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Left: Brand & Copyright */}
            <div className="flex flex-col gap-2 md:text-left text-center">
                <div className="flex items-center gap-2 justify-center md:justify-start opacity-60 hover:opacity-100 transition-opacity">
                    <Hexagon size={14} className="text-brand fill-brand/20" strokeWidth={2} />
                    <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-ink-secondary">Capital Growth Ecosystem</span>
                </div>
                <p className="text-[10px] text-ink-muted leading-relaxed">
                    © 2024 Capital Inteligente. All rights reserved.<br className="hidden md:block" />
                    Engineered for high-performance investment consulting.
                </p>
            </div>

            {/* Right: Links & Status */}
            <div className="flex flex-col items-center md:items-end gap-2">
                <div className="flex gap-6">
                    <a href="#" className="text-[11px] font-medium text-ink-secondary hover:text-brand transition-colors">Soporte</a>
                    <a href="#" className="text-[11px] font-medium text-ink-secondary hover:text-brand transition-colors">Privacidad</a>
                    <a href="#" className="text-[11px] font-medium text-ink-secondary hover:text-brand transition-colors">Términos</a>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-glass-dark border border-glass-darkBorder">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <span className="text-[9px] font-mono text-ink-muted">System Operational v2.5.0</span>
                </div>
            </div>

        </div>
      </div>
    </footer>
  );
};
