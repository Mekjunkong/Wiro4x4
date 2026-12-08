import { COOKIE_CONSENT_KEY, COOKIE_CONSENT_EVENT } from "@/lib/cookieConsent";
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "wouter";
import { TrackedWhatsAppLink } from "@/components/TrackedWhatsAppLink";
import { WhatsAppIcon } from "@/components/wiro/icons";

export function FloatingActionButtons() {
  const { t, language } = useLanguage();
  const [location] = useLocation();
  const isBookingPage = location === "/book" || location === "/plan-trip";

  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [primaryVisible, setPrimaryVisible] = useState(true);

  useEffect(() => {
    const sync = () => {
      try {
        setCookieAccepted(!!localStorage.getItem(COOKIE_CONSENT_KEY));
      } catch {
        setCookieAccepted(false);
      }
    };
    sync();
    window.addEventListener(COOKIE_CONSENT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(COOKIE_CONSENT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setPrimaryVisible(visible.size > 0);
      },
      { threshold: 0 }
    );
    const actions = document.querySelectorAll("[data-whatsapp-cta]");
    actions.forEach(action => observer.observe(action));
    if (!actions.length) setPrimaryVisible(false);
    return () => observer.disconnect();
  }, [location]);

  const whatsappMessage =
    language === "he"
      ? "שלום WIRO 4x4, נשמח לבדוק זמינות לטיול פרטי.\nתאריכים: __\nמספר מטיילים: __\nמלון או אזור איסוף: __\nרעיון למסלול: __\nצרכי כשרות / שבת / מדריך בעברית: __"
      : "Hi WIRO 4x4, I'd like to check availability for a private tour.\nDates: __\nGroup size: __\nPickup area or hotel: __\nRoute idea: __\nKosher / Shabbat / Hebrew-guide needs: __";
  if (isBookingPage || !cookieAccepted || primaryVisible) return null;

  const isRtl = language === "he";
  const bottomClass =
    "bottom-[calc(1rem+env(safe-area-inset-bottom))] md:bottom-6";
  const sideClass = isRtl ? "left-4 md:left-6" : "right-4 md:right-6";

  return (
    <div
      className={`fixed ${sideClass} ${bottomClass}`}
      role="group"
      aria-label={t("Quick actions", "פעולות מהירות")}
      style={{ zIndex: 9997 }}
    >
      <div className="flex flex-col items-end gap-2">
        <TrackedWhatsAppLink
          sourceCode={language === "he" ? "GLOBAL-FLOAT-HE" : "GLOBAL-FLOAT-EN"}
          humanMessage={whatsappMessage}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-[#1c1c1c] shadow-lg flex items-center justify-center gap-2 px-4 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
          aria-label={t(
            "Check availability on WhatsApp",
            "בדיקת זמינות בוואטסאפ"
          )}
        >
          <WhatsAppIcon size={20} />
          <span className="text-sm font-semibold">
            {t("WhatsApp", "וואטסאפ")}
          </span>
        </TrackedWhatsAppLink>
      </div>
    </div>
  );
}
