"use client";

import { useState, useEffect } from "react";
import { X, Download } from "lucide-react";

export default function InstallPWABanner() {
  const [show, setShow] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Check if user already dismissed it
    const dismissed = localStorage.getItem("pwa_install_dismissed");
    if (dismissed === "true") return;

    // Listen for the beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Show banner after 30 seconds
      setTimeout(() => {
        setShow(true);
      }, 30000);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Also handle successful installation
    window.addEventListener("appinstalled", () => {
      setShow(false);
      localStorage.setItem("pwa_install_dismissed", "true");
    });

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    
    // Show the native prompt
    deferredPrompt.prompt();
    
    // Wait for the user to respond
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === "accepted") {
      setShow(false);
    }
    
    // We can't use the prompt again
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShow(false);
    localStorage.setItem("pwa_install_dismissed", "true");
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6 md:left-auto md:w-96 transform transition-all duration-500 animate-in slide-in-from-bottom-10">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/5 rounded-full blur-xl" />
        
        <button 
          onClick={handleDismiss}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 p-1.5 rounded-full transition-colors"
        >
          <X size={16} />
        </button>

        <div className="flex gap-4 items-start mb-4">
          <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
            <span className="font-bold text-xl">S</span>
          </div>
          <div>
            <h3 className="font-bold text-gray-800 leading-tight">Install Aplikasi Sekolah</h3>
            <p className="text-xs text-gray-500 mt-1 leading-relaxed">
              Tambahkan ke layar utama untuk akses lebih cepat dan pengalaman yang lebih baik!
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={handleDismiss}
            className="flex-1 py-2 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Nanti Saja
          </button>
          <button 
            onClick={handleInstall}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-white bg-primary hover:bg-blue-800 rounded-lg shadow-md transition-colors"
          >
            <Download size={14} /> Pasang Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}
