import { useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronDown, Menu, X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function PortfolioNavigation() {
  const { activeSection, activeItem } = useActiveSection();

  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const activeLabel =
    navigation.find(item => item.id === activeSection)?.label ?? "Accueil";

  const closeMenus = () => {
    setDesktopOpen(null);
    setMobileOpen(false);
    setExpanded(null);
  };

  const navigate = (id: string) => {
    closeMenus();

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "instant"
      : "smooth";

    if (id === "accueil") {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    document.getElementById(id)?.scrollIntoView({
      behavior,
      block: "start",
    });
  };

  useEffect(() => {
    const handleOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeMenus();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (mobileOpen) {
          burgerRef.current?.focus();
        } else if (desktopOpen) {
          document.getElementById(`nav-trigger-${desktopOpen}`)?.focus();
        }

        closeMenus();
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleResize = () => closeMenus();

    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    mediaQuery.addEventListener("change", handleResize);

    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [mobileOpen, desktopOpen]);

  const baseButton =
    "rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-700";

  const activeButton = "bg-blue-50 text-blue-700";

  const inactiveButton = "text-gray-700 hover:bg-gray-100 hover:text-blue-700";

  return (
    <div ref={rootRef}>
      {/* Desktop */}
      <div className="hidden items-center gap-1 md:flex">
        {navigation.map(item => {
          const active = activeSection === item.id;
          const open = desktopOpen === item.id;

          return (
            <div
              key={item.id}
              className="relative"
              onMouseEnter={() => {
                if (item.children) {
                  setDesktopOpen(item.id);
                }
              }}
              onMouseLeave={() => setDesktopOpen(null)}
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setDesktopOpen(null);
                }
              }}
            >
              <div
                className={`flex items-center rounded-lg ${
                  active ? activeButton : ""
                }`}
              >
                <button
                  type="button"
                  aria-current={active ? "location" : undefined}
                  onClick={() => navigate(item.id)}
                  className={`${baseButton} ${
                    active ? activeButton : inactiveButton
                  } ${
                    item.id === "contact" && !active
                      ? "bg-blue-700 text-white hover:bg-blue-800 hover:text-white"
                      : ""
                  }`}
                >
                  {item.label}
                </button>

                {item.children && (
                  <button
                    id={`nav-trigger-${item.id}`}
                    type="button"
                    aria-label={`Sous-menu ${item.label}`}
                    aria-expanded={open}
                    aria-controls={`nav-panel-${item.id}`}
                    onClick={() => setDesktopOpen(open ? null : item.id)}
                    className="rounded-md py-2 pr-2 text-gray-500 hover:text-blue-700 focus-visible:ring-2 focus-visible:ring-blue-700"
                  >
                    <ChevronDown
                      size={15}
                      className={`transition-transform ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}
              </div>

              {item.children && open && (
                <div
                  id={`nav-panel-${item.id}`}
                  className="absolute right-0 top-full z-50 w-64 pt-3"
                >
                  <div className="max-h-[70dvh] overflow-y-auto rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                    <button
                      type="button"
                      onClick={() => navigate(item.id)}
                      className="mb-1 w-full rounded-lg bg-blue-50 px-3 py-2 text-left text-sm font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      Vue d'ensemble
                    </button>

                    {item.children.map(child => (
                      <button
                        key={child.id}
                        type="button"
                        aria-current={
                          activeItem === child.id ? "location" : undefined
                        }
                        onClick={() => navigate(child.id)}
                        className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-blue-700 ${
                          activeItem === child.id
                            ? activeButton
                            : inactiveButton
                        }`}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile */}
      <div className="flex items-center gap-2 md:hidden">
      <button
          type="button"
          onClick={() => navigate(activeSection)}
          aria-label={`Revenir au début de la rubrique ${activeLabel}`}
          title={`Retour au début : ${activeLabel}`}
          className="inline-flex max-w-40 items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-all hover:bg-blue-100 active:scale-95 focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          <ArrowUp size={13} className="shrink-0" aria-hidden="true" />
          <span className="truncate">{activeLabel}</span>
        </button>

        <button
          ref={burgerRef}
          type="button"
          aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMobileOpen(previous => !previous);
            setExpanded(activeSection);
          }}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-700"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-200 bg-white shadow-xl md:hidden"
        >
          <div className="container flex flex-col gap-2 py-4">
            {navigation.map(item => {
              const active = activeSection === item.id;
              const open = expanded === item.id;

              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-gray-200"
                >
                  <div
                    className={`flex items-center ${
                      active ? activeButton : ""
                    }`}
                  >
                    <button
                      type="button"
                      aria-current={active ? "location" : undefined}
                      onClick={() => navigate(item.id)}
                      className="flex-1 px-4 py-3 text-left text-sm font-semibold"
                    >
                      {item.label}
                    </button>

                    {item.children && (
                      <button
                        type="button"
                        aria-label={`Sous-menu ${item.label}`}
                        aria-expanded={open}
                        aria-controls={`mobile-panel-${item.id}`}
                        onClick={() => setExpanded(open ? null : item.id)}
                        className="p-3 text-gray-500 focus-visible:ring-2 focus-visible:ring-blue-700"
                      >
                        <ChevronDown
                          size={18}
                          className={`transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {item.children && open && (
                    <div
                      id={`mobile-panel-${item.id}`}
                      className="space-y-1 border-t border-gray-100 bg-gray-50 p-2"
                    >
                      {item.children.map(child => (
                        <button
                          key={child.id}
                          type="button"
                          aria-current={
                            activeItem === child.id ? "location" : undefined
                          }
                          onClick={() => navigate(child.id)}
                          className={`block w-full rounded-lg px-4 py-2.5 text-left text-sm focus-visible:ring-2 focus-visible:ring-blue-700 ${
                            activeItem === child.id
                              ? activeButton
                              : inactiveButton
                          }`}
                        >
                          {child.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
