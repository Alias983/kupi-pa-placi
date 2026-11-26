import React, { useState } from 'react';
import { Box, Truck, ShieldCheck, MapPin, Calculator, X, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ShippingModal({ isOpen, onClose }) {
  const [selectedService, setSelectedService] = useState('dexpress');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#151d30] border border-[#232f48] w-full max-w-lg rounded-3xl p-5 sm:p-6 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/80 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            📦
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Vodič za jeftinu razmenu</h2>
            <p className="text-xs text-slate-400">Kako razmeniti glupost a ne platiti skuplju poštarinu od same stvari</p>
          </div>
        </div>

        {/* Pravilo #1: Lokalno preuzimanje */}
        <div className="mb-4 p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-start gap-3">
          <div className="text-xl">☕</div>
          <div>
            <h4 className="text-xs font-bold text-emerald-400">Zlatno pravilo: „Kafanska razmena” (0 RSD)</h4>
            <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
              Ako ste iz istog grada, nađite se u prolazu (Vračar, Liman, Centar...). Obe strane popiju kafu i razmene promašaj bez ijednog dinara troška!
            </p>
          </div>
        </div>

        {/* Kalkulator paketomata */}
        <div className="mb-4">
          <h4 className="text-xs font-bold text-slate-300 mb-2.5 flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5 text-red-400" />
            <span>Poređenje cena slanja u Srbiji:</span>
          </h4>

          <div className="space-y-2">
            {/* Paketomat */}
            <div 
              onClick={() => setSelectedService('dexpress')}
              className={`p-3 rounded-2xl border cursor-pointer transition ${
                selectedService === 'dexpress' 
                  ? 'bg-red-500/10 border-red-500/50' 
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-red-600/30 text-red-400 flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1">
                      <span>D Express / Pošta Paketomat (Preporučeno)</span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-semibold">Najjeftinije</span>
                    </div>
                    <div className="text-[10px] text-slate-400">Ubacite u ormarić na pumpi/marketu, preuzimanje 24/7 kodom</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-amber-400">~250 RSD</div>
                  <div className="text-[10px] text-slate-500">fiksno</div>
                </div>
              </div>
            </div>

            {/* Klasična kurirska služba */}
            <div 
              onClick={() => setSelectedService('classic')}
              className={`p-3 rounded-2xl border cursor-pointer transition ${
                selectedService === 'classic' 
                  ? 'bg-red-500/10 border-red-500/50' 
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-300">Klasična kurirska dostava na adresu</div>
                    <div className="text-[10px] text-slate-400">Čeka se kurir kući, skuplje od većine Temu sitnica</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-black text-red-400">450 - 650 RSD</div>
                  <div className="text-[10px] text-slate-500">+ otkupnina</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Savet za bezbednost */}
        <div className="p-3 bg-slate-900/90 rounded-2xl border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <span>
            <strong>Bezbednost:</strong> Nikada ne uplaćujte unapred nepoznatim osobama na račun. Koristite samo lično viđanje ili paketomat sa preuzimanjem.
          </span>
        </div>

      </div>
    </div>
  );
}
