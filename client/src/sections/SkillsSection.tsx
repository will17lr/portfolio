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

          <p className="text-body text-gray-600 max-w-3xl leading-relaxed text-justify hyphens-auto">
            Je conçois et développe des applications Full Stack, de l'interface
            utilisateur à l'architecture serveur, en intégrant la sécurité, les
            tests et le déploiement. Mon parcours professionnel enrichit cette
            approche technique par la rigueur, l'autonomie, le sens du service
            et le travail en équipe.
          </p>
        </div>

        {/* Mobile interactive skills */}
        <div className="mb-8 lg:hidden">
          <MobileSkillKeyboard onPlay={playNote} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {skills.map(({ icon: Icon, note, ...skill }) => (
            <SkillCard
              key={skill.title}
              {...skill}
              icon={<Icon size={24} />}
              onPlay={isDesktop ? () => playNote(note) : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
