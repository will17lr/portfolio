import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSkillSound } from "@/hooks/useSkillSound";
import SkillCard from "@/components/SkillCard";
import MobileSkillKeyboard from "@/components/MobileSkillKeyboard";
import { skills } from "@/data/skills";

export default function SkillsSection() {
  const [skillSoundEnabled, setSkillSoundEnabled] = useState(true);

  const { playNote } = useSkillSound(skillSoundEnabled);
  const [isDesktop, setIsDesktop] = useState(
    () => window.matchMedia("(min-width: 1024px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container">
        <div className="mb-6 lg:mb-16" data-reveal>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-heading-lg text-gray-900">Compétences</h2>

            <button
              type="button"
              onClick={() => setSkillSoundEnabled(previous => !previous)}
              aria-label="Son des compétences"
              aria-pressed={skillSoundEnabled}
              className={`
                inline-flex shrink-0 items-center gap-2
                rounded-full border px-3 py-2
                text-xs font-medium transition-colors
                ${
                  skillSoundEnabled
                    ? "border-blue-200 bg-blue-50 text-blue-700"
                    : "border-gray-200 bg-white text-gray-500"
                }
              `}
            >
              {skillSoundEnabled ? (
                <Volume2 size={16} />
              ) : (
                <VolumeX size={16} />
              )}

              <span className="hidden sm:inline">
                {skillSoundEnabled ? "Son activé" : "Son désactivé"}
              </span>
            </button>
          </div>

          <div className="mt-4 mb-6 h-1 w-35 rounded-full bg-linear-to-r from-sky-500 to-indigo-500" />

          <p className="section-description text-body leading-relaxed text-gray-600">
            De la conception au déploiement, je mobilise des compétences
            techniques et humaines pour développer des applications web et
            mobile complètes.
          </p>
        </div>

        {/* Mobile interactive skills */}
        <div className="mb-8 lg:hidden">
          <MobileSkillKeyboard onPlay={playNote} />
        </div>

        <div className="skills-uniform-grid grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Développement web et mobile",
              items: skills.slice(0, 4),
            },
            {
              title: "Outils et pratiques professionnelles",
              items: skills.slice(4),
            },
          ].map(group => (
            <div key={group.title} className="contents">
              <h3 className="col-span-full self-end text-heading-md text-gray-900">
                {group.title}
              </h3>

              {group.items.map(({ id, icon: Icon, note, ...skill }) => (
                <div key={id} id={id} className="h-full min-w-0">
                  <SkillCard
                    {...skill}
                    icon={<Icon size={24} />}
                    onPlay={isDesktop ? () => playNote(note) : undefined}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
