import React, { useState, useEffect } from 'react';
import { Download, Smartphone, X, Sparkles, Check, Share, PlusSquare } from 'lucide-react';

export default function InstallPrompt({ forceOpen, onManualClose }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Provera da li je app već instalirana i pokrenuta kao samostalna (standalone)
    const isInStandaloneMode = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
    setIsStandalone(Boolean(isInStandaloneMode));

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    // Ako je već u standalone (kao app), ne prikazujemo
    if (isInStandaloneMode) return;

    // Proveravamo da li je korisnik u ovoj sesiji već zatvorio baner
    const dismissed = sessionStorage.getItem('pwa_prompt_dismissed');

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!dismissed) {
        setShowPrompt(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Na mobilnim uređajima ili desktopu, prikaži prompt odmah nakon 1.5 sekunde ako nije zatvoren
    const timer = setTimeout(() => {
      if (!dismissed && !isInStandaloneMode) {
        setShowPrompt(true);
      }
    }, 1500);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      clearTimeout(timer);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    } else {
      // Ako browser nema spreman native prompt (npr. Chrome/Firefox na desktopu ili Safari)
      alert('Za instalaciju: kliknite na ikonicu sa strelicom u vrhu pretraživača (Install App) ili u meniju na tri tačkice izaberite "Instaliraj aplikaciju".');
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    sessionStorage.setItem('pwa_prompt_dismissed', 'true');
    if (onManualClose) onManualClose();
  };

  const isOpen = forceOpen || (showPrompt && !isStandalone);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#151d30] border-2 border-red-500/50 w-full max-w-sm rounded-3xl p-5 shadow-2xl relative text-white animate-in slide-in-from-bottom duration-300">
        
        {/* Zatvori */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Zaglavlje */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-2xl shadow-lg shadow-red-600/40 shrink-0">
            😭
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-base font-black">Instaliraj KupiPaPlači</h3>
              <span className="text-[9px] bg-red-500/20 text-red-400 font-extrabold px-1.5 py-0.5 rounded uppercase border border-red-500/30">
                PWA
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Radi direktno sa ekrana telefona</p>
          </div>
        </div>

        {/* Prednosti instalacije */}
        <div className="p-3 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-2 mb-4">
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Otvara se odmah u punom ekranu (bez URL bara)</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Ne troši memoriju telefona kao teške app</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Brzo kačenje promašaja direktno iz kamere</span>
          </div>
        </div>

        {/* iOS Uputstvo ili Android 1-click dugme */}
        {isIOS ? (
          <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700 text-xs text-slate-300 space-y-1.5 mb-2">
            <p className="font-bold text-white flex items-center gap-1.5">
              <Share className="w-3.5 h-3.5 text-blue-400" />
              <span>Kako na iPhone/iPad (Safari):</span>
            </p>
            <ol className="list-decimal list-inside text-[11px] text-slate-400 space-y-1">
              <li>Klikni na ikonicu <strong>Share</strong> (kvadrat sa strelicom na dnu)</li>
              <li>Izaberi opciju <strong>„Add to Home Screen”</strong> (Dodaj na početni ekran)</li>
            </ol>
          </div>
        ) : (
          <button
            onClick={handleInstallClick}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black py-3 px-4 rounded-2xl text-xs sm:text-sm shadow-xl shadow-red-900/40 active:scale-98 transition mb-2"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Skini i dodaj na telefon</span>
          </button>
        )}

        <button
          onClick={handleDismiss}
          className="w-full py-2 text-center text-xs text-slate-400 hover:text-slate-300 transition"
        >
          Nastavi u browseru
        </button>

      </div>
    </div>
  );
}
