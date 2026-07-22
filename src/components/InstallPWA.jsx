import React, { useState, useEffect } from 'react';
import { Download, X, Share, PlusSquare, Smartphone, Check } from 'lucide-react';
import { playClick } from '../utils/audio.js';

function isIOSDevice() {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent.toLowerCase();
  const isIos = /iphone|ipad|ipod/.test(ua);
  const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return isIos || isIPadOS;
}

function isStandaloneApp() {
  if (typeof window === 'undefined') return false;
  return (
    window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches
  );
}

export default function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [alreadyStandalone, setAlreadyStandalone] = useState(false);

  useEffect(() => {
    const standalone = isStandaloneApp();
    setAlreadyStandalone(standalone);
    if (standalone) return; // Don't show install prompts if already installed

    const ios = isIOSDevice();
    setIsIOS(ios);

    // Check if dismissed in this session
    const dismissed = sessionStorage.getItem('truco_pwa_dismissed');
    if (dismissed) return;

    if (ios) {
      // Show iOS banner automatically on iOS Safari after a short delay
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1200);
      return () => clearTimeout(timer);
    }

    // Android / Desktop Chrome / Edge standard PWA prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    playClick();

    if (isIOS) {
      // Show iOS step-by-step installation modal
      setShowIOSModal(true);
      setShowBanner(false);
      return;
    }

    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    playClick();
    setShowBanner(false);
    try {
      sessionStorage.setItem('truco_pwa_dismissed', 'true');
    } catch (e) {}
  };

  if (alreadyStandalone) return null;

  return (
    <>
      {/* Floating Install Banner (Bottom of Screen) */}
      {showBanner && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm z-40 animate-bounce-short">
          <div className="glass-panel p-4 rounded-2xl border border-amber-500/40 shadow-2xl flex items-center justify-between space-x-3">
            <div className="flex items-center space-x-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-400 text-slate-950 flex items-center justify-center flex-shrink-0 font-extrabold shadow-md">
                <Smartphone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-extrabold text-slate-100 truncate">
                  Instalar App Truco
                </h4>
                <p className="text-[11px] text-slate-400 truncate">
                  {isIOS ? 'Añadir a pantalla de inicio iOS' : 'Funciona offline sin internet'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 flex-shrink-0">
              <button
                onClick={handleInstallClick}
                className="active-press px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md shadow-amber-500/20 flex items-center gap-1"
              >
                {isIOS ? 'Ver cómo' : 'Instalar'}
              </button>
              <button
                onClick={handleDismiss}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white"
                title="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* iOS Step-by-Step Installation Modal */}
      {showIOSModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="glass-panel-glow p-6 rounded-3xl max-w-sm w-full space-y-5 text-center relative border border-amber-500/40 shadow-2xl">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Smartphone className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-extrabold text-white">Instalar en iPhone / iPad</h3>
              </div>
              <button
                onClick={() => {
                  playClick();
                  setShowIOSModal(false);
                }}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 text-left leading-relaxed">
              En Safari para iOS, sigue estos 2 sencillos pasos para instalar el Anotador en tu pantalla principal:
            </p>

            {/* Visual Steps List */}
            <div className="space-y-3 text-left">
              {/* Step 1 */}
              <div className="flex items-start space-x-3 p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0 font-bold text-xs border border-amber-500/30">
                  1
                </div>
                <div className="text-xs space-y-1">
                  <p className="font-bold text-slate-100 flex items-center gap-1.5">
                    Toca el botón <span className="p-1 rounded bg-slate-800 text-amber-400 inline-flex items-center"><Share className="w-3.5 h-3.5" /></span> Compartir
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Se encuentra en la barra inferior (o superior) de Safari.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start space-x-3 p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold text-xs border border-emerald-500/30">
                  2
                </div>
                <div className="text-xs space-y-1">
                  <p className="font-bold text-slate-100 flex items-center gap-1.5">
                    Selecciona <span className="p-1 rounded bg-slate-800 text-emerald-400 inline-flex items-center gap-1 font-extrabold"><PlusSquare className="w-3.5 h-3.5" /> Agregar a inicio</span>
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Desliza hacia abajo en el menú de opciones y confirma con "Agregar".
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom button */}
            <button
              onClick={() => {
                playClick();
                setShowIOSModal(false);
              }}
              className="active-press w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs tracking-wide shadow-lg shadow-amber-500/20 flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              ¡ENTENDIDO!
            </button>
          </div>
        </div>
      )}
    </>
  );
}
