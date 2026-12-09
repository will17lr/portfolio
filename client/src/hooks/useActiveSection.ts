import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState("accueil");
  const [activeItem, setActiveItem] = useState("");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      const offset = 100;
      let current = navigation[0];

      for (const section of navigation.slice(1)) {
        const element = document.getElementById(section.id);

        if (element && element.getBoundingClientRect().top <= offset) {
          current = section;
        }
      }

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      if (atBottom && window.scrollY > 0) {
        current = navigation[navigation.length - 1];
      }

      let item = "";

      for (const child of current.children ?? []) {
        const element = document.getElementById(child.id);

        if (!element) continue;

        const rect = element.getBoundingClientRect();

        if (rect.top <= offset && rect.bottom > offset) {
          item = child.id;
          break;
        }
      }

      // Plusieurs cartes peuvent partager la meme ligne sur desktop.
      // Dans ce cas, seule la rubrique principale est mise en evidence.
      if (
        current.id === "skills" &&
        window.matchMedia("(min-width: 768px)").matches
      ) {
        item = "";
      }

      setActiveSection(current.id);
      setActiveItem(item);
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);

    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);

      observer.disconnect();

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return { activeSection, activeItem };
}
