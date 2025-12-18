
import React, { useState, useMemo, useEffect } from 'react';
import { GlassCard } from './GlassCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CURRENCY_SYMBOL } from '../constants';
import { Calculator, Sparkles, CreditCard, Info, Plus, ChevronDown, Trash2, Printer, Loader2, Download, Hexagon, Calendar, CheckCircle2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from "jspdf";

// --- Shared Components ---

const InputLabel = ({ children, onWhite = false }: { children?: React.ReactNode, onWhite?: boolean }) => (
  <label className={`text-[10px] uppercase tracking-wider font-semibold mb-2 block ${onWhite ? 'text-ink-muted' : 'text-ink-muted'}`}>
    {children}
  </label>
);

// Enhanced GlassInput with better padding handling and flexible width
const GlassInput = ({ value, onChange, type = "text", className = "", inputClassName = "", suffix, readOnly = false }: any) => (
  <div className={`relative group w-full ${className}`}>
    <input 
      type={type}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      className={`
        w-full bg-glass-dark border border-glass-darkBorder rounded-xl px-4 py-3 text-sm text-ink-primary 
        focus:outline-none focus:border-brand focus:bg-glass-darkHover transition-all placeholder-ink-muted
        ${readOnly ? 'cursor-default opacity-70' : ''}
        ${suffix ? 'pr-10' : ''} 
        ${inputClassName}
      `}
      style={{ lineHeight: 'normal' }}
    />
    {suffix && (
       <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-muted pointer-events-none select-none">{suffix}</span>
    )}
  </div>
);

// --- Analysis Tab (Hybrid) ---

const AnalysisTab: React.FC = () => {
  const [propertyValue, setPropertyValue] = useState(4500);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(4.5);
  const [appreciationRate, setAppreciationRate] = useState(5.0);
  const [years, setYears] = useState(25);
  const [isAnimating, setIsAnimating] = useState(false);

  const results = useMemo(() => {
    const principal = propertyValue * (1 - downPaymentPercent / 100);
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = years * 12;
    
    const monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    const chartData = [];
    let currentBalance = principal;
    const appreciationDecimal = appreciationRate / 100;

    for (let year = 0; year <= years; year++) {
      const propertyVal = propertyValue * Math.pow(1 + appreciationDecimal, year);
      chartData.push({
        year: `Año ${year}`,
        equity: Math.round(propertyVal - currentBalance),
        debt: Math.round(currentBalance),
        propertyVal: Math.round(propertyVal)
      });

      const yearlyPrincipalPayment = (monthlyPayment * 12) - (currentBalance * (interestRate/100));
      currentBalance -= yearlyPrincipalPayment;
      if (currentBalance < 0) currentBalance = 0;
    }

    return {
      monthlyPayment: isNaN(monthlyPayment) ? 0 : monthlyPayment,
      totalInvestment: propertyValue,
      initialPayment: propertyValue * (downPaymentPercent / 100),
      chartData
    };
  }, [propertyValue, downPaymentPercent, interestRate, years, appreciationRate]);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 300);
    return () => clearTimeout(timer);
  }, [results.monthlyPayment, appreciationRate]);

  return (
    <div id="analysis-view-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
      {/* Controls Panel - DARK GLASS */}
      <div className="lg:col-span-4 space-y-6">
        <GlassCard variant="dark" className="space-y-8">
           <div className="space-y-3">
              <div className="flex justify-between text-sm">
                 <span className="text-ink-secondary">Valor Propiedad ({CURRENCY_SYMBOL})</span>
                 <span className="text-ink-primary font-medium">{propertyValue.toLocaleString()}</span>
              </div>
              <input 
                type="range" min="1000" max="15000" step="100" value={propertyValue}
                onChange={(e) => setPropertyValue(Number(e.target.value))}
                className="w-full h-1 bg-glass-darkBorder rounded-lg appearance-none cursor-pointer accent-brand"
              />
           </div>
           
           <div className="space-y-3">
              <div className="flex justify-between text-sm">
                 <span className="text-ink-secondary">Pie (%)</span>
                 <span className="text-ink-primary font-medium">{downPaymentPercent}%</span>
              </div>
              <div className="flex gap-2">
                {[10, 15, 20, 25, 30].map(val => (
                   <button 
                     key={val} onClick={() => setDownPaymentPercent(val)}
                     className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${downPaymentPercent === val ? 'bg-brand text-[#F8FAFC]' : 'bg-glass-darkHover text-ink-muted hover:text-ink-primary'}`}
                   >
                     {val}%
                   </button>
                ))}
              </div>
           </div>

           <div className="space-y-3">
              <div className="flex justify-between text-sm">
                 <span className="text-ink-secondary">Rentabilidad Zona (%)</span>
                 <span className="text-ink-primary font-medium">{appreciationRate}%</span>
              </div>
              <input 
                type="range" min="0" max="15" step="0.1" value={appreciationRate}
                onChange={(e) => setAppreciationRate(Number(e.target.value))}
                className="w-full h-1 bg-glass-darkBorder rounded-lg appearance-none cursor-pointer accent-brand"
              />
           </div>

           <div className="space-y-3">
              <div className="flex justify-between text-sm">
                 <span className="text-ink-secondary">Tasa de Interés (%)</span>
                 <span className="text-ink-primary font-medium">{interestRate}%</span>
              </div>
              <input 
                type="range" min="1" max="12" step="0.1" value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-1 bg-glass-darkBorder rounded-lg appearance-none cursor-pointer accent-brand"
              />
           </div>

           <div className="space-y-3">
              <div className="flex justify-between text-sm">
                 <span className="text-ink-secondary">Plazo (Años)</span>
                 <span className="text-ink-primary font-medium">{years} Años</span>
              </div>
              <input 
                type="range" min="5" max="30" step="5" value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full h-1 bg-glass-darkBorder rounded-lg appearance-none cursor-pointer accent-brand"
              />
           </div>
        </GlassCard>

        {/* Insight Card - DARK GLASS */}
        <GlassCard variant="dark" className="flex items-start space-x-3 bg-brand/5 border-brand/20">
           <div className="p-2 bg-brand/10 rounded-lg shrink-0">
             <Sparkles size={18} className="text-brand" />
           </div>
           <div>
             <h4 className="text-sm font-semibold text-ink-primary mb-1">Capital Growth Insight</h4>
             <p className="text-xs text-ink-secondary leading-relaxed">
                Con una rentabilidad proyectada del <span className="text-brand font-bold">{appreciationRate}%</span> anual, se estima duplicar el patrimonio neto en el año 12.
             </p>
           </div>
        </GlassCard>
      </div>

      {/* Visualization Panel */}
      <div className="lg:col-span-8 flex flex-col gap-6">
         <div className="grid grid-cols-2 gap-4">
            {/* KPI Cards - DARK GLASS */}
            <GlassCard variant="dark" className="flex flex-col justify-between h-36 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Calculator size={48} className="text-ink-muted" />
               </div>
               <span className="text-xs text-ink-muted uppercase tracking-wider font-semibold">Dividendo Estimado</span>
               <div>
                   <span className={`text-4xl font-light text-ink-primary tracking-tight transition-all duration-300 ${isAnimating ? 'opacity-50 blur-[2px]' : 'opacity-100 blur-0'}`}>
                      {CURRENCY_SYMBOL} {results.monthlyPayment.toFixed(1)}
                   </span>
                   <div className="h-1.5 w-full bg-glass-darkHover rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-brand w-[60%]" />
                   </div>
               </div>
            </GlassCard>

            <GlassCard variant="dark" className="flex flex-col justify-between h-36 relative overflow-hidden">
               <span className="text-xs text-ink-muted uppercase tracking-wider font-semibold">Inversión Inicial (Pie)</span>
               <div>
                   <span className="text-4xl font-light text-brand tracking-tight">
                      {CURRENCY_SYMBOL} {results.initialPayment.toLocaleString()}
                   </span>
                   <p className="text-xs text-ink-secondary font-medium mt-1">+ Gastos operacionales no incluidos</p>
               </div>
            </GlassCard>
         </div>

         {/* Chart - DARK GLASS */}
         <GlassCard variant="dark" className="flex-1 min-h-[400px] flex flex-col">
            <h3 className="text-lg font-light text-ink-primary mb-6">Proyección de Patrimonio</h3>
            <div className="flex-1 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={results.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorEquity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1F3C88" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#1F3C88" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorDebt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6E7B8E" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#6E7B8E" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#6E7B8E', fontSize: 12}} interval={4}/>
                    <YAxis hide />
                    <Tooltip contentStyle={{ backgroundColor: '#0A1020', borderColor: 'rgba(255, 255, 255, 0.14)', borderRadius: '12px' }} itemStyle={{ color: '#F2F6FA', fontSize: '12px' }} labelStyle={{ color: '#A9B4C2', fontSize: '10px', textTransform: 'uppercase' }}/>
                    <Area type="monotone" dataKey="equity" name="Patrimonio Neto" stroke="#1F3C88" strokeWidth={3} fillOpacity={1} fill="url(#colorEquity)" />
                    <Area type="monotone" dataKey="debt" name="Deuda Bancaria" stroke="#6E7B8E" strokeWidth={2} fillOpacity={1} fill="url(#colorDebt)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </GlassCard>
      </div>
    </div>
  );
}

// --- Quotation Tab (Hybrid) ---

interface Unit {
    id: number;
    price: string | number;
}

const QuotationTab: React.FC = () => {
    // --- State Management ---
    const [units, setUnits] = useState<Unit[]>([{ id: 1, price: 3119 }]);
    const [discount, setDiscount] = useState<string | number>(0);
    const [bonusPie, setBonusPie] = useState<string | number>(10);
    const [upfrontPercent, setUpfrontPercent] = useState<string | number>(1);
    const [upfrontInstallments, setUpfrontInstallments] = useState<string | number>(1);
    
    // Distribution Split
    const [distributionSplit, setDistributionSplit] = useState(50);

    const [constructionInstallments, setConstructionInstallments] = useState<string | number>(24);
    const [deliveryInstallments, setDeliveryInstallments] = useState<string | number>(36);
    const [pieObjective, setPieObjective] = useState<string | number>(20);
    const [ufToClp, setUfToClp] = useState<string | number>(38000); 
    const [annualRate, setAnnualRate] = useState<string | number>(4.5); 
    
    // Payment Methods State
    const [constructionPaymentMethod, setConstructionPaymentMethod] = useState<string>('Toku');
    const [deliveryPaymentMethod, setDeliveryPaymentMethod] = useState<string>('Toku');
    
    // Payment Options List
    const paymentOptions = [
      "Crédito Directo",
      "Toku",
      "Pagaré",
      "Cheque",
      "Contado",
      "Tarjeta de Crédito"
    ];

    // --- Actions ---
    const addUnit = () => {
        const newId = units.length > 0 ? Math.max(...units.map(u => u.id)) + 1 : 1;
        setUnits([...units, { id: newId, price: 3119 }]);
    };

    const removeUnit = (id: number) => {
        if (units.length > 1) {
            setUnits(units.filter(u => u.id !== id));
        }
    };

    const updateUnitPrice = (id: number, val: string) => {
        setUnits(units.map(u => u.id === id ? { ...u, price: val } : u));
    };

    // Helper to safely get numbers for calculation
    const getNum = (val: string | number) => {
        if (typeof val === 'number') return val;
        if (val === '') return 0;
        const parsed = parseFloat(val);
        return isNaN(parsed) ? 0 : parsed;
    };

    // --- Core Logic ---
    const totalListPrice = useMemo(() => units.reduce((sum, u) => sum + getNum(u.price), 0), [units]);
    const finalPrice = useMemo(() => totalListPrice * (1 - getNum(discount)/100), [totalListPrice, discount]);
    const savings = totalListPrice - finalPrice;

    const bonoPieValue = finalPrice * (getNum(bonusPie) / 100);
    const upfrontValue = finalPrice * (getNum(upfrontPercent) / 100);
    const totalDownPaymentTarget = finalPrice * (getNum(pieObjective) / 100);
    
    const remainderToDistributeValue = Math.max(0, totalDownPaymentTarget - bonoPieValue - upfrontValue);
    const remainderToDistributePercent = finalPrice > 0 ? (remainderToDistributeValue / finalPrice) * 100 : 0;

    const beforeDeliveryValue = remainderToDistributeValue * (distributionSplit / 100);
    const afterDeliveryValue = remainderToDistributeValue * ((100 - distributionSplit) / 100);
    
    const beforeDeliveryPercent = finalPrice > 0 ? (beforeDeliveryValue / finalPrice) * 100 : 0;
    const afterDeliveryPercent = finalPrice > 0 ? (afterDeliveryValue / finalPrice) * 100 : 0;

    const numConstructionInstallments = getNum(constructionInstallments);
    const constructionMonthlyCLP = numConstructionInstallments > 0 
        ? (beforeDeliveryValue * getNum(ufToClp)) / numConstructionInstallments 
        : 0;

    const numDeliveryInstallments = getNum(deliveryInstallments);
    const deliveryMonthlyCLP = numDeliveryInstallments > 0 
        ? (afterDeliveryValue * getNum(ufToClp)) / numDeliveryInstallments 
        : 0;
    
    const numUpfrontInstallments = getNum(upfrontInstallments);
    const upfrontMonthlyCLP = numUpfrontInstallments > 0 
        ? (upfrontValue * getNum(ufToClp)) / numUpfrontInstallments
        : 0;

    const totalClientPaymentUF = upfrontValue + beforeDeliveryValue + afterDeliveryValue;
    const totalClientPaymentCLP = totalClientPaymentUF * getNum(ufToClp);

    const loanAmount = finalPrice - totalDownPaymentTarget;
    
    const calculateMortgage = (years: number) => {
        const r = getNum(annualRate) / 100 / 12;
        const n = years * 12;
        const ufVal = getNum(ufToClp);
        if (r === 0) return (loanAmount / n) * ufVal;
        const monthlyUF = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        return monthlyUF * ufVal;
    };

    return (
        <div className="flex flex-col gap-8 pb-8">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fade-in">
                {/* Left Column: Configuration - DARK GLASS */}
                <div className="xl:col-span-5 space-y-4">
                    
                    {/* 1. Units & Prices */}
                    <GlassCard variant="dark" className="!p-5">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">Unidades & Precios</span>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-2 mr-2">
                                    <span className="text-[10px] text-ink-muted whitespace-nowrap">Valor UF:</span>
                                    <div className="w-full min-w-[140px]">
                                        <GlassInput 
                                            type="number"
                                            value={ufToClp} 
                                            onChange={(e: any) => setUfToClp(e.target.value)} 
                                            inputClassName="text-right font-mono"
                                            suffix="$"
                                        />
                                    </div>
                                </div>
                                <button 
                                    onClick={addUnit}
                                    className="text-xs text-brand hover:text-white font-medium flex items-center transition-colors bg-glass-darkHover px-2 py-1 rounded-lg border border-glass-darkBorder"
                                >
                                    <Plus size={12} className="mr-1" /> Agregar
                                </button>
                            </div>
                        </div>
                        
                        <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar pr-1">
                            {units.map((unit, index) => (
                                <div key={unit.id} className="flex items-center gap-3 animate-fade-in">
                                    <div className="text-ink-muted text-xs font-mono w-6">#{index + 1}</div>
                                    <div className="flex-1">
                                        <GlassInput 
                                            type="number"
                                            value={unit.price} 
                                            onChange={(e: any) => updateUnitPrice(unit.id, e.target.value)} 
                                            suffix="UF"
                                        />
                                    </div>
                                    {units.length > 1 && (
                                        <button 
                                            onClick={() => removeUnit(unit.id)}
                                            className="text-ink-muted hover:text-red-400 transition-colors p-2"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </GlassCard>

                    {/* 2. Commercial Conditions */}
                    <GlassCard variant="dark" className="!p-5">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">Condiciones Comerciales</span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-brand/10 text-brand border border-brand/20">Apalancamiento</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <InputLabel>Descuento (%)</InputLabel>
                                <GlassInput 
                                    type="number"
                                    value={discount} 
                                    onChange={(e: any) => setDiscount(e.target.value)} 
                                />
                            </div>
                            <div>
                                <InputLabel>Bono Pie (%)</InputLabel>
                                <GlassInput 
                                    type="number"
                                    value={bonusPie} 
                                    onChange={(e: any) => setBonusPie(e.target.value)} 
                                    inputClassName="text-brand font-medium" 
                                />
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-3 border-t border-glass-darkBorder text-sm">
                            <span className="text-ink-muted">Precio Final: <span className="text-ink-primary font-medium">{finalPrice.toFixed(1)} UF</span></span>
                            <span className="text-brand">Ahorro: {savings.toFixed(1)} UF</span>
                        </div>
                    </GlassCard>

                    {/* 3. Down Payment & Upfront */}
                    <GlassCard variant="dark" className="!p-5 border-l-[3px] border-l-brand">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">Pie y Abono</span>
                            <span className="px-2 py-0.5 rounded text-[10px] bg-canvas-secondary text-ink-secondary border border-glass-darkBorder">Pie Objetivo: {pieObjective}%</span>
                        </div>
                        <div className="mb-3">
                            <InputLabel>Upfront / Abono Contra Promesa</InputLabel>
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <GlassInput 
                                        type="number"
                                        value={upfrontPercent} 
                                        onChange={(e: any) => setUpfrontPercent(e.target.value)} 
                                        suffix="%" 
                                    />
                                </div>
                                <div className="w-full flex-1">
                                    <GlassInput 
                                        type="number"
                                        value={upfrontInstallments} 
                                        onChange={(e: any) => setUpfrontInstallments(e.target.value)} 
                                        suffix="Cuotas" 
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="text-right text-xs text-ink-muted">
                            {numUpfrontInstallments > 1 ? 'Cuota Upfront:' : 'Paga ahora:'} <span className="text-ink-primary">
                                {numUpfrontInstallments > 1 ? (upfrontValue / numUpfrontInstallments).toFixed(1) : upfrontValue.toFixed(1)} UF
                            </span>
                        </div>
                    </GlassCard>

                    {/* 4. Distribution */}
                    <GlassCard variant="dark" className="!p-5">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-xs font-semibold text-ink-muted uppercase tracking-wider">Distribución del Saldo ({remainderToDistributePercent.toFixed(1)}%)</span>
                            <span className="text-[10px] text-ink-secondary">{distributionSplit}% / {100 - distributionSplit}%</span>
                        </div>
                        
                        {/* Interactive Slider Split */}
                        <div className="mb-6 relative h-2 w-full rounded-full overflow-hidden bg-glass-darkHover">
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                step="5"
                                value={distributionSplit}
                                onChange={(e) => setDistributionSplit(Number(e.target.value))}
                                className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                            />
                            <div className="absolute inset-0 w-full h-full flex z-10 pointer-events-none">
                                <div 
                                    style={{ width: `${distributionSplit}%` }} 
                                    className="h-full bg-brand transition-all duration-300"
                                />
                                <div 
                                    style={{ width: `${100 - distributionSplit}%` }} 
                                    className="h-full bg-ink-muted/20 transition-all duration-300"
                                />
                            </div>
                            {/* Slider Thumb */}
                            <div 
                                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-ink-primary rounded-full z-10 pointer-events-none shadow-lg transition-all duration-300 border-2 border-canvas-main"
                                style={{ left: `calc(${distributionSplit}% - 8px)` }}
                            />
                        </div>
                        
                        <div className="flex justify-between text-[10px] text-ink-muted mb-6 px-1">
                            <span className="text-brand font-medium">{beforeDeliveryPercent.toFixed(1)}% Antes</span>
                            <span className="text-ink-secondary font-medium">{afterDeliveryPercent.toFixed(1)}% Después</span>
                        </div>

                        <div className="space-y-4">
                            {/* Before Delivery */}
                            <div className="relative pl-3 border-l-2 border-brand/40">
                                <h4 className="text-xs text-brand mb-2 font-medium">Antes de Entrega ({beforeDeliveryValue.toFixed(1)} UF)</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <InputLabel>Cuotas</InputLabel>
                                        <GlassInput 
                                            type="number"
                                            value={constructionInstallments} 
                                            onChange={(e: any) => setConstructionInstallments(e.target.value)} 
                                        />
                                    </div>
                                    <div>
                                        <InputLabel>Medio Pago</InputLabel>
                                        <div className="relative">
                                            <select 
                                                value={constructionPaymentMethod}
                                                onChange={(e) => setConstructionPaymentMethod(e.target.value)}
                                                className="w-full bg-glass-dark border border-glass-darkBorder rounded-xl px-3 py-3 text-sm text-ink-primary appearance-none focus:outline-none focus:border-brand h-auto" 
                                                style={{ lineHeight: 'normal' }}
                                            >
                                                {paymentOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                            </select>
                                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* After Delivery */}
                            <div className="relative pl-3 border-l-2 border-ink-muted/30">
                                <h4 className="text-xs text-ink-secondary mb-2 font-medium">Etapa de Entrega ({afterDeliveryValue.toFixed(1)} UF)</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <InputLabel>Cuotas</InputLabel>
                                        <GlassInput 
                                            type="number"
                                            value={deliveryInstallments} 
                                            onChange={(e: any) => setDeliveryInstallments(e.target.value)} 
                                        />
                                    </div>
                                    <div>
                                        <InputLabel>Medio Pago</InputLabel>
                                        <div className="relative">
                                            <select 
                                                value={deliveryPaymentMethod}
                                                onChange={(e) => setDeliveryPaymentMethod(e.target.value)}
                                                className="w-full bg-glass-dark border border-glass-darkBorder rounded-xl px-3 py-3 text-sm text-ink-primary appearance-none focus:outline-none focus:border-brand h-auto" 
                                                style={{ lineHeight: 'normal' }}
                                            >
                                                {paymentOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                            </select>
                                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </GlassCard>

                    {/* 5. Dividend Estimation */}
                    <div className="pt-2 px-1">
                        <span className="text-[10px] font-semibold text-ink-muted uppercase tracking-wider mb-3 block">Estimación Dividendo ({(100 - getNum(pieObjective))}% Financiamiento)</span>
                        <div className="grid grid-cols-3 gap-2 mb-4">
                            {[
                                { year: 15, val: calculateMortgage(15) },
                                { year: 20, val: calculateMortgage(20) },
                                { year: 30, val: calculateMortgage(30) }
                            ].map(item => (
                                <div key={item.year} className="text-center p-2 rounded-lg bg-glass-dark border border-glass-darkBorder">
                                    <div className="text-sm font-medium text-ink-primary">${Math.round(item.val).toLocaleString('es-CL')}</div>
                                    <div className="text-[10px] text-ink-muted">{item.year} Años</div>
                                </div>
                            ))}
                        </div>
                        <div className="flex items-center justify-end gap-2">
                            <span className="text-xs text-ink-muted">Tasa Anual (%):</span>
                            <div className="w-full max-w-[120px]">
                                <GlassInput 
                                    type="number"
                                    value={annualRate} 
                                    onChange={(e: any) => setAnnualRate(e.target.value)}
                                    inputClassName="text-right" 
                                />
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Column: Visual Breakdown - CONSISTENT DARK GLASS */}
                <div className="xl:col-span-7 flex flex-col gap-4">
                    
                    {/* 1. Header Total */}
                    <div className="flex justify-end items-end text-right mb-2">
                        <div>
                            <span className="text-xs font-semibold text-brand uppercase tracking-wider block mb-1">Total Portafolio</span>
                            <div className="text-5xl font-light text-ink-primary tracking-tight leading-none">{finalPrice.toFixed(0)} UF</div>
                            <span className="text-xs text-ink-secondary">{units.length} Unidades</span>
                        </div>
                    </div>

                    {/* 2. Upfront Card - DARK GLASS */}
                    <GlassCard variant="dark" className="relative !p-6 overflow-hidden flex justify-between items-center group border-l-[4px] border-l-brand">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <CreditCard size={18} className="text-brand" />
                                <h3 className="text-lg font-medium text-ink-primary">Abono Inicial (Upfront)</h3>
                            </div>
                            <p className="text-sm text-ink-secondary">Se paga al firmar promesa ({getNum(upfrontPercent)}%)</p>
                        </div>
                        <div className="text-right relative z-10">
                            <div className="text-3xl font-light text-brand">${Math.round(upfrontMonthlyCLP).toLocaleString('es-CL')}</div>
                            <div className="text-sm text-ink-secondary font-mono">
                                {numUpfrontInstallments > 1 ? `${numUpfrontInstallments} x ${(upfrontValue / numUpfrontInstallments).toFixed(1)} UF` : `${upfrontValue.toFixed(1)} UF`}
                            </div>
                        </div>
                    </GlassCard>

                    {/* 3. Middle Section: Construction & Delivery */}
                    <div className="grid grid-cols-1 gap-4">
                        
                        {/* During Construction - DARK GLASS */}
                        <GlassCard variant="dark" className="!p-8 relative overflow-hidden flex flex-col items-center justify-center text-center group min-h-[200px] border border-glass-darkBorder">
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                                <span className="text-sm font-semibold text-ink-primary">Durante la Construcción</span>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-glass-darkHover text-brand px-3 py-1 rounded-lg text-xs font-bold border border-glass-darkBorder">{numConstructionInstallments} CUOTAS</span>
                            </div>
                            
                            <div className="relative z-10 mt-6">
                                <span className="text-xs text-ink-muted uppercase tracking-widest mb-2 block font-semibold">Cuota Mensual Estimada</span>
                                <div className="text-5xl font-light text-ink-primary mb-2">${Math.round(constructionMonthlyCLP).toLocaleString('es-CL')}</div>
                                <span className="px-3 py-1 bg-brand/10 rounded-full text-xs text-brand font-bold border border-brand/20">
                                    {beforeDeliveryValue.toFixed(1)} UF Total
                                </span>
                            </div>
                            <p className="absolute bottom-4 left-0 w-full text-center text-xs text-ink-muted">Pago en cuotas vía {constructionPaymentMethod}</p>
                        </GlassCard>

                        {/* Delivery Stage - DARK GLASS */}
                        <GlassCard variant="dark" className="!p-8 relative overflow-hidden flex flex-col items-center justify-center text-center group min-h-[200px]">
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-ink-secondary" />
                                <span className="text-sm font-medium text-ink-primary">Etapa de entrega</span>
                            </div>
                            <div className="absolute top-4 right-4">
                                <span className="bg-glass-darkHover text-ink-secondary px-3 py-1 rounded-lg text-xs font-bold border border-glass-darkBorder">{numDeliveryInstallments} CUOTAS</span>
                            </div>
                            
                            <div className="relative z-10 mt-6">
                                <span className="text-xs text-ink-muted uppercase tracking-widest mb-2 block">Cuota Mensual Estimada</span>
                                <div className="text-5xl font-light text-ink-primary mb-2">${Math.round(deliveryMonthlyCLP).toLocaleString('es-CL')}</div>
                                <span className="px-3 py-1 bg-glass-dark rounded-full text-xs text-ink-secondary border border-glass-darkBorder">
                                    {afterDeliveryValue.toFixed(1)} UF Total
                                </span>
                            </div>
                            <p className="absolute bottom-4 left-0 w-full text-center text-xs text-ink-muted">Saldo restante vía {deliveryPaymentMethod}</p>
                        </GlassCard>
                    </div>

                    {/* 4. Leverage Summary - Dark Glass */}
                    <GlassCard variant="dark" className="!p-4 bg-glass-dark border-brand/20 flex items-start gap-3">
                        <Info size={18} className="text-brand mt-0.5" />
                        <div>
                            <h4 className="text-sm font-medium text-ink-primary">Resumen de Apalancamiento</h4>
                            <p className="text-xs text-ink-secondary leading-relaxed">
                                Gracias al <span className="text-brand font-medium">Bono Pie del {getNum(bonusPie)}%</span>, el banco cubrirá {finalPrice.toFixed(1)} UF adicionales. El cliente solo debe cubrir el {getNum(pieObjective) - getNum(bonusPie)}% del valor final.
                            </p>
                        </div>
                    </GlassCard>

                    {/* 5. Footer Total - DARK GLASS */}
                    <GlassCard variant="dark" className="!p-6 flex justify-between items-center mt-auto bg-canvas-secondary border-t border-glass-darkBorder">
                        <div>
                            <span className="text-xs font-bold text-ink-muted uppercase tracking-wider block mb-1">Pie Real a Pagar (Cliente)</span>
                            <span className="text-sm text-ink-secondary font-mono">Total UF: {totalClientPaymentUF.toFixed(1)}</span>
                        </div>
                        <div className="text-3xl font-light text-brand">
                            ${Math.round(totalClientPaymentCLP).toLocaleString('es-CL')}
                        </div>
                    </GlassCard>
                    
                    <div className="text-right text-[10px] text-ink-muted px-2">
                        * Cálculo referencial basado en UF del día (${getNum(ufToClp).toLocaleString('es-CL')}).
                    </div>
                </div>
            </div>

            {/* --- PRINTABLE INVOICE SUMMARY (Bottom Section) --- */}
            <div className="mt-48 border-t border-glass-darkBorder pt-8">
                <div className="flex items-center gap-2 mb-6 opacity-80">
                    <Printer size={16} className="text-brand" />
                    <span className="text-xs uppercase tracking-widest text-ink-muted font-bold">Vista Previa de Impresión</span>
                </div>

                {/* The Invoice Container - Light Theme for PDF Clarity */}
                <div id="quotation-invoice-container" className="bg-[#F8FAFC] p-8 md:p-12 rounded-xl text-slate-900 shadow-xl max-w-4xl mx-auto border border-slate-200">
                    {/* Header */}
                    <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Hexagon size={24} className="text-brand fill-brand/10 stroke-[2px]" />
                                <span className="text-xl font-bold tracking-[0.2em] text-slate-900">CAPITAL GROWTH</span>
                            </div>
                            <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Departamento de Inversiones</p>
                        </div>
                        <div className="text-right">
                            <h2 className="text-3xl font-mono font-bold text-slate-900 tracking-tight">COTIZACIÓN</h2>
                            <p className="text-sm font-mono text-slate-500 mt-1">#{new Date().getTime().toString().slice(-6)}</p>
                            <p className="text-xs font-mono text-slate-400 mt-1">{new Date().toLocaleDateString('es-CL')}</p>
                        </div>
                    </div>

                    {/* Section 1: Units & Base Price */}
                    <div className="mb-8">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-200 pb-2">Detalle de Propiedad</h3>
                        <table className="w-full text-sm font-mono">
                            <thead>
                                <tr className="text-slate-500 text-left">
                                    <th className="pb-2 font-medium">Concepto</th>
                                    <th className="pb-2 text-right font-medium">Valor Base</th>
                                </tr>
                            </thead>
                            <tbody className="text-slate-800">
                                {units.map((u, i) => (
                                    <tr key={u.id}>
                                        <td className="py-1">Unidad #{i+1} (Dpto Inversión)</td>
                                        <td className="py-1 text-right">{Number(u.price).toFixed(2)} UF</td>
                                    </tr>
                                ))}
                                <tr className="border-t border-slate-200 font-bold">
                                    <td className="pt-2">Subtotal Lista</td>
                                    <td className="pt-2 text-right">{totalListPrice.toFixed(2)} UF</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Section 2: Discounts & Final Price */}
                    <div className="mb-8 bg-slate-100 p-4 rounded-lg">
                        <div className="flex justify-between text-sm font-mono mb-2">
                            <span className="text-slate-500">Descuento aplicado ({getNum(discount)}%)</span>
                            <span className="text-emerald-600">- {(totalListPrice * (getNum(discount)/100)).toFixed(2)} UF</span>
                        </div>
                        <div className="flex justify-between text-lg font-mono font-bold pt-2 border-t border-slate-300">
                            <span className="text-slate-900">PRECIO FINAL</span>
                            <span className="text-brand">{finalPrice.toFixed(2)} UF</span>
                        </div>
                    </div>

                    {/* Section 3: Payment Breakdown */}
                    <div className="grid grid-cols-2 gap-8 mb-8">
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-200 pb-2">Plan de Pagos (Cliente)</h3>
                            <ul className="space-y-3 text-sm font-mono text-slate-700">
                                <li className="flex justify-between">
                                    <span>1. Abono Inicial (Upfront)</span>
                                    <span className="font-bold">{upfrontValue.toFixed(1)} UF</span>
                                </li>
                                
                                {/* Detailed Construction Stage */}
                                <li className="flex flex-col gap-1 border-b border-slate-100 pb-2">
                                    <div className="flex justify-between">
                                        <span>2. Durante Construcción</span>
                                        <span className="font-bold">{beforeDeliveryValue.toFixed(1)} UF</span>
                                    </div>
                                    <div className="pl-4 text-xs text-slate-500 mb-1">
                                        <div className="flex justify-between mb-0.5">
                                            <span>• {getNum(constructionInstallments)} cuotas de aprox.</span>
                                            <span>${Math.round(constructionMonthlyCLP).toLocaleString('es-CL')}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>• Medio de Pago:</span>
                                            <span className="font-medium uppercase text-slate-600">{constructionPaymentMethod}</span>
                                        </div>
                                    </div>
                                </li>

                                {/* Detailed Delivery Stage */}
                                <li className="flex flex-col gap-1 border-b border-slate-100 pb-2">
                                    <div className="flex justify-between">
                                        <span>3. Contra Entrega</span>
                                        <span className="font-bold">{afterDeliveryValue.toFixed(1)} UF</span>
                                    </div>
                                    <div className="pl-4 text-xs text-slate-500 mb-1">
                                        <div className="flex justify-between mb-0.5">
                                            <span>• {getNum(deliveryInstallments)} cuotas de aprox.</span>
                                            <span>${Math.round(deliveryMonthlyCLP).toLocaleString('es-CL')}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>• Medio de Pago:</span>
                                            <span className="font-medium uppercase text-slate-600">{deliveryPaymentMethod}</span>
                                        </div>
                                    </div>
                                </li>

                                <li className="border-t border-slate-200 pt-2 mt-2 flex justify-between font-bold text-slate-900">
                                    <span>Total Pie ({getNum(pieObjective) - getNum(bonusPie)}%)</span>
                                    <span>{totalClientPaymentUF.toFixed(1)} UF</span>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-200 pb-2">Financiamiento</h3>
                            <ul className="space-y-3 text-sm font-mono text-slate-700">
                                <li className="flex justify-between text-emerald-600">
                                    <span>+ Bono Pie ({getNum(bonusPie)}%)</span>
                                    <span>{bonoPieValue.toFixed(1)} UF</span>
                                </li>
                                <li className="flex justify-between text-slate-900">
                                    <span>+ Crédito Hipotecario</span>
                                    <span>{loanAmount.toFixed(1)} UF</span>
                                </li>
                                <li className="border-t border-slate-200 pt-2 mt-2 flex justify-between font-bold text-slate-500">
                                    <span>Total Financiamiento</span>
                                    <span>{(loanAmount + bonoPieValue).toFixed(1)} UF</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                     {/* Footer Summary */}
                     <div className="border-t-2 border-slate-900 pt-6 flex justify-between items-end">
                        <div className="text-[10px] text-slate-400 max-w-[50%] leading-relaxed">
                            * Valores en UF referenciales según fecha de emisión.
                            * La aprobación del crédito hipotecario está sujeta a evaluación bancaria.
                            * Gastos operacionales y de escrituración no incluidos.
                        </div>
                        <div className="text-right">
                            <span className="block text-xs uppercase tracking-widest text-slate-500 mb-1">Total a Pagar en Pesos (Aprox)</span>
                            <span className="block text-2xl font-mono font-bold text-slate-900">${Math.round(totalClientPaymentCLP).toLocaleString('es-CL')}</span>
                            <span className="block text-xs text-slate-400 mt-1">Valor UF: ${getNum(ufToClp).toLocaleString('es-CL')}</span>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    );
};

export const CalculatorView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'quotation' | 'analysis'>('quotation');
  const [isCapturing, setIsCapturing] = useState(false);

  const handleCapture = async () => {
    // If we are on Quotation tab, capture the Invoice. If on Analysis, capture the analysis container.
    const targetId = activeTab === 'quotation' ? 'quotation-invoice-container' : 'analysis-view-container';
    const element = document.getElementById(targetId);
    
    if (!element) return;
    
    setIsCapturing(true);
    try {
        await new Promise(resolve => setTimeout(resolve, 100));

        const canvas = await html2canvas(element, {
            backgroundColor: activeTab === 'quotation' ? '#F8FAFC' : '#05070D', // Light for invoice, dark for charts
            scale: 2, 
            logging: false,
            useCORS: true
        });

        const imgData = canvas.toDataURL("image/png");
        
        // Generate PDF
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        // Calculate dimensions to fit width with some margin
        const margin = 10;
        const availableWidth = pdfWidth - (margin * 2);
        const imgProps = pdf.getImageProperties(imgData);
        const imgHeight = (imgProps.height * availableWidth) / imgProps.width;

        // Add header if needed, but the image contains everything now
        pdf.addImage(imgData, 'PNG', margin, margin, availableWidth, imgHeight);
        pdf.save(`Cotizacion_Capital_Growth_${new Date().toLocaleDateString('es-CL').replace(/\//g, '-')}.pdf`);

    } catch (error) {
        console.error("PDF generation failed:", error);
        alert("Hubo un error al generar el PDF. Por favor intenta nuevamente.");
    } finally {
        setIsCapturing(false);
    }
  };

  return (
    <div className="h-full flex flex-col animate-fade-in">
       <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-light text-ink-primary mb-2">Simulador de Inversión</h1>
          <p className="text-ink-secondary font-light text-sm">Proyecta rentabilidad y gestiona cotizaciones.</p>
        </div>
        
        <div className="flex items-center gap-3">
             {/* Print Button - Restored */}
             <button 
                onClick={handleCapture}
                disabled={isCapturing}
                className="flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand/20"
             >
                {isCapturing ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                <span>{isCapturing ? 'Generando PDF...' : 'Descargar PDF'}</span>
             </button>

            {/* Tab Switcher - Swapped Order */}
            <div className="bg-glass-dark p-1 rounded-xl border border-glass-darkBorder flex gap-1">
                <button 
                    onClick={() => setActiveTab('quotation')}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${activeTab === 'quotation' ? 'bg-brand text-white shadow-lg' : 'text-ink-secondary hover:text-ink-primary hover:bg-white/5'}`}
                >
                    Cotizador
                </button>
                <button 
                    onClick={() => setActiveTab('analysis')}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${activeTab === 'analysis' ? 'bg-brand text-white shadow-lg' : 'text-ink-secondary hover:text-ink-primary hover:bg-white/5'}`}
                >
                    Análisis Financiero
                </button>
            </div>
        </div>
      </div>

      <div className="flex-1">
         {activeTab === 'analysis' ? <AnalysisTab /> : <QuotationTab />}
      </div>
    </div>
  );
};
