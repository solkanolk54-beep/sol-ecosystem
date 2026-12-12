import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, ExternalLink, X, CheckCircle2, WifiOff } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // Hide install button when already running in standalone PWA mode
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) {
        // User dismissed native dialog or prompt wasn't accepted; keep button available
      }
      return;
    }
    setShowGuideModal(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title="ثبّت تطبيق منظومة SOL على هاتفك أو جهازك"
        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-[11px] sm:text-xs font-extrabold shadow-sm transition-all cursor-pointer shrink-0 border border-emerald-300/60"
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">ثبّت التطبيق الآن</span>
        <span className="sm:hidden whitespace-nowrap">تثبيت</span>
      </button>

      {showGuideModal && (
        <div
          dir="rtl"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#112217] border border-emerald-200 dark:border-emerald-800 p-6 shadow-2xl text-right"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-emerald-800/60">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0F5132] flex items-center justify-center text-[#A3E635]">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-stone-900 dark:text-white">
                    تثبيت تطبيق منظومة SOL
                  </h3>
                  <p className="text-[11px] text-stone-500 dark:text-emerald-300">
                    يعمل كتطبيق مستقل ويدعم وضع عدم الاتصال في الميدان
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="إغلاق"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="mt-4 space-y-3 text-sm text-stone-700 dark:text-stone-200">
                <p className="font-semibold text-stone-900 dark:text-emerald-100">
                  لتثبيت التطبيق على أجهزة iPhone و iPad (متصفح Safari):
                </p>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 dark:bg-black/25 border border-stone-200 dark:border-emerald-900/60">
                  <Share className="w-5 h-5 text-[#0F5132] dark:text-[#A3E635] shrink-0 mt-0.5" />
                  <span>
                    1. اضغط على زر <strong>المشاركة (Share)</strong> في شريط Safari السفلي أو العلوي.
                  </span>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-stone-50 dark:bg-black/25 border border-stone-200 dark:border-emerald-900/60">
                  <PlusSquare className="w-5 h-5 text-[#0F5132] dark:text-[#A3E635] shrink-0 mt-0.5" />
                  <span>
                    2. مرّر للأسفل واختر <strong>إضافة إلى الشاشة الرئيسية (Add to Home Screen)</strong> ثم اضغط <strong>إضافة</strong>.
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-stone-700 dark:text-stone-200">
                {isInIframe ? (
                  <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-100 leading-relaxed">
                    أنت تشاهد التطبيق حالياً داخل نافذة المعاينة المدمجة. لتفعيل التثبيت المباشر على جهازك، افتح التطبيق في تبويب متصفح مستقل أولاً:
                  </div>
                ) : (
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    يمكنك تثبيت منظومة SOL مباشرة من شريط عنوان المتصفح (أيقونة التثبيت) أو من قائمة المتصفح باختيار <strong>تثبيت التطبيق / Install App</strong>.
                  </p>
                )}

                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>تشغيل سريع من الشاشة الرئيسية بدون متصفح</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>تخزين مؤقت للعمل الميداني عند ضعف الشبكة</span>
                  </div>
                </div>

                {isInIframe && typeof window !== 'undefined' && (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center justify-center gap-2 w-full rounded-xl bg-[#0F5132] hover:bg-[#165B37] text-white py-2.5 px-4 text-xs font-bold shadow transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>فتح في تبويب مستقل للتثبيت المباشر</span>
                  </a>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="mt-5 w-full rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-white/10 dark:hover:bg-white/15 py-2.5 text-xs font-bold text-stone-800 dark:text-stone-100 transition-colors cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      dir="rtl"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white shadow-lg border border-amber-400/50"
    >
      <WifiOff className="w-3.5 h-3.5 animate-pulse" />
      <span>وضع عدم الاتصال — يتم استخدام البيانات المخزنة محلياً</span>
    </div>
  );
};
