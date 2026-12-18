import React, { useState } from 'react';
import { Download, CheckCircle2, Smartphone, WifiOff, X } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../utils/usePWAInstall';
import { useAppLanguage } from '../utils/useAppLanguage';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t, dir } = useAppLanguage();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [showManualGuide, setShowManualGuide] = useState(false);

  if (isInstalled) {
    return (
      <div className="h-9 px-3 rounded-xl bg-emerald-50 text-emerald-800 inline-flex items-center gap-1.5 text-xs font-semibold">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>{t.pwa.installedOnDevice}</span>
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="h-9 px-3.5 rounded-xl bg-emerald-600 text-white font-label text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-emerald-700 transition-colors shadow-sm"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>{t.pwa.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="h-9 px-3.5 rounded-xl bg-slate-900 text-white font-label text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-800 transition-colors"
        >
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
          <span>{t.pwa.installOnIOS}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div dir={dir} className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-base font-bold text-slate-900">
                  {t.pwa.iosTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.common.close}
                  className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.pwa.iosStep1}
                <br />
                {t.pwa.iosStep2}
                <br />
                {t.pwa.iosStep3}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="h-9 w-full rounded-xl bg-slate-900 text-white font-label text-xs font-semibold"
              >
                {t.pwa.gotIt}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowManualGuide(true)}
        className="h-9 px-3.5 rounded-xl bg-slate-100 text-slate-800 font-label text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-200 transition-colors"
      >
        <Smartphone className="w-3.5 h-3.5 shrink-0" />
        <span>{t.pwa.installGuide}</span>
      </button>

      {showManualGuide && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div dir={dir} className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-title text-base font-bold text-slate-900">
                {t.pwa.manualTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowManualGuide(false)}
                aria-label={t.common.close}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t.pwa.manualDesc}
            </p>
            <button
              type="button"
              onClick={() => setShowManualGuide(false)}
              className="h-9 w-full rounded-xl bg-slate-900 text-white font-label text-xs font-semibold"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { t, dir } = useAppLanguage();

  if (isOnline) return null;

  return (
    <div
      dir={dir}
      className="mx-4 mt-3 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-2 text-xs font-medium"
    >
      <WifiOff className="w-4 h-4 shrink-0 text-amber-700" />
      <span>{t.pwa.offlineBanner}</span>
    </div>
  );
};
