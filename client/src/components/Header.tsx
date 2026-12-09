import PortfolioNavigation from "@/components/PortfolioNavigation";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export default function Header() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
  const previewImage = `${import.meta.env.BASE_URL}images/preview-messenger.png`;
  const logoImage = `${import.meta.env.BASE_URL}images/logo.png`;

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (logoRef.current && !logoRef.current.contains(event.target as Node)) {
        setIsPreviewOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPreviewOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    setIsPreviewOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
      <nav className="container flex items-center justify-between h-16">
        <div
          ref={logoRef}
          className="group/logo relative flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setIsPreviewOpen(current => !current)}
            aria-expanded={isPreviewOpen}
            aria-label="Afficher la carte de visite"
            className="
    logo-spin-hint
    relative
    flex
    h-10
    w-10
    items-center
    justify-center
    overflow-hidden
    rounded-lg
    bg-gray-950
    shadow-sm
    transition-all
    duration-300
    hover:scale-110
    hover:shadow-2xl
    focus-visible:ring-2
    focus-visible:ring-blue-700
    focus-visible:ring-offset-2
  "
          >
            <img
              src={logoImage}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="font-bold text-gray-900 transition-colors hover:text-blue-700 focus-visible:rounded focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            Will
          </button>

          <div
            className={`absolute left-0 top-12 z-50 w-[min(calc(100vw-2rem),20rem)] translate-y-2 overflow-hidden rounded-lg border border-gray-200 bg-white opacity-0 shadow-2xl transition-all duration-200 group-hover/logo:translate-y-0 group-hover/logo:opacity-100 group-focus-within/logo:translate-y-0 group-focus-within/logo:opacity-100 ${
              isPreviewOpen
                ? "translate-y-0 opacity-100"
                : "pointer-events-none"
            }`}
          >
            <button
              type="button"
              onClick={() => setIsPreviewOpen(false)}
              aria-label="Fermer la carte de visite"
              className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-950/80 text-white shadow-sm transition-colors hover:bg-gray-950 focus-visible:ring-2 focus-visible:ring-white"
            >
              <X size={16} aria-hidden="true" />
            </button>
            <img
              src={previewImage}
              alt="Aperçu du portfolio de Wilfried Vogler"
              className="w-full bg-gray-50"
            />
            <div className="border-t border-gray-100 p-3">
              <p className="text-sm font-semibold text-gray-900">
                Portfolio Wilfried Vogler
              </p>
              <p className="text-xs text-gray-600">
                Développeur Full Stack Web & Mobile
              </p>
            </div>
          </div>
        </div>

        <PortfolioNavigation />
      </nav>
    </header>
  );
}
