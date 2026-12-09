import { useEffect, useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Code2,
  Database,
  Zap,
  Phone,
  FileText,
  Sparkles,
  Terminal,
  Braces,
  Rocket,
  Server,
  Smartphone,
  Container,
  BrainCircuit,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  useSkillSound,
  SKILL_NOTES,
} from "@/hooks/useSkillSound";
import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import SkillCard from "@/components/SkillCard";
import MobileSkillKeyboard from "@/components/MobileSkillKeyboard";
import TemporalisShowcase from "@/components/TemporalisShowcase";
import TemporalisMobileShowcase from "@/components/TemporalisMobileShowcase";
import PortfolioTerminal from "@/components/PortfolioTerminal";

const currentYear = new Date().getFullYear();
const linkedInUrl = "https://www.linkedin.com/in/vogler-wilfried23/";
const cvRequestLink =
  "mailto:w.vogler@outlook.fr?subject=Demande%20de%20CV&body=Bonjour%20Wilfried,%0D%0A%0D%0AJe%20souhaite%20recevoir%20votre%20CV.%0D%0A%0D%0AVoici%20mes%20coordonnees%20:%0D%0A-%20Nom%20:%20%0D%0A-%20Entreprise%20:%20%0D%0A-%20Email%20:%20%0D%0A-%20Telephone%20:%20%0D%0A%0D%0AMerci.";
const DateBadge = ({ start, end }: { start: string; end: string }) => {
  return (
    <span
      className="
        inline-flex
        w-fit
        max-w-full
        shrink-0
        flex-col
        items-center
        justify-center
        rounded-full
        bg-blue-100
        px-3
        py-1.5
        text-center
        text-sm
        font-medium
        leading-tight
        text-blue-700
        lg:flex-row
        lg:px-4
        lg:py-2 
        lg:whitespace-nowrap
      "
    >
      <span className="whitespace-nowrap">{start}</span>
      <span className="hidden lg:inline">&nbsp;–&nbsp;</span>
      <span className="whitespace-nowrap">{end}</span>
    </span>
  );
};

export default function Home() {
  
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

  const [typedCode, setTypedCode] = useState("");

  useEffect(() => {
    const messages = [
      'console.log("Code with purpose.");',
      'console.log("Build. Test. Deploy.");',
      'console.log("Beyond the code.");',
      'console.log("Let\'s build together!");',
    ];

    let messageIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const animate = () => {
      const message = messages[messageIndex];

      setTypedCode(message.slice(0, charIndex));

      if (!deleting && charIndex === message.length) {
        deleting = true;
        timeout = setTimeout(animate, 2500);
        return;
      }

      if (deleting && charIndex === 0) {
        deleting = false;
        messageIndex = (messageIndex + 1) % messages.length;
        timeout = setTimeout(animate, 600);
        return;
      }

      charIndex += deleting ? -1 : 1;

      timeout = setTimeout(animate, deleting ? 35 : 75);
    };

    animate();

    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-b from-white via-slate-50 to-slate-100">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-orange-100/30 blur-3xl"></div>
        </div>

        <div className="container">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[3fr_5fr] lg:items-center lg:gap-10 xl:gap-12">
            <div className="animate-fade-in-up flex min-w-0 w-full flex-col lg:justify-between lg:self-stretch lg:py-12">
            <div>
              <div className="mb-5 inline-flex w-fit max-w-full self-start items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-small font-semibold text-orange-700">
                <Sparkles size={16} />
                  Portfolio • Développement Web & Mobile
              </div>
              <h1 className="mb-3 text-display text-gray-900">
                Wilfried <span className="text-blue-700">VOGLER</span>
              </h1>
              <p className="mb-6 text-lg font-semibold text-blue-700">
                Développeur Full Stack Web & Mobile
              </p>
            </div>
              
              <div className="mb-6 w-full min-w-0 space-y-4 text-body text-gray-600 leading-relaxed lg:space-y-6 xl:text-lg xl:leading-relaxed">
                <p>
                  Diplômé en développement web et web mobile, je conçois des{" "}
                  <strong className="font-semibold text-gray-900">
                    applications Full Stack
                  </strong>
                  , de l'interface utilisateur à l'architecture serveur,
                  en intégrant la gestion des données, la sécurité,
                  les tests et le déploiement.
                </p>

                <p>
                  Mon parcours professionnel dans le soin et la distribution
                  m'apporte une{" "}
                  <strong className="font-semibold text-gray-900">
                    maturité professionnelle, une rigueur et un sens du service
                  </strong>{" "}
                  que je mets aujourd'hui au service du développement informatique.
                </p>
              </div>

              <div className="mx-auto grid w-full max-w-sm grid-cols-1 gap-3 lg:gap-4">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg bg-blue-700 px-6 py-3 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-lg"
                >
                  Me contacter
                </a>
                <a
                  href={cvRequestLink}
                  className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-orange-200 px-6 py-3 font-medium text-orange-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-orange-50"
                >
                  <FileText
                    size={20}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5"
                  />
                  Demander mon CV
                </a>
                <a
                  href="https://github.com/will17lr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50"
                >
                  <Github
                    size={20}
                    className="transition-transform duration-200 group-hover:rotate-6"
                  />
                  GitHub
                </a>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-blue-200 px-6 py-3 font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50"
                >
                  <Linkedin
                    size={20}
                    className="transition-transform duration-200 group-hover:scale-110"
                  />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="block min-w-0 w-full" data-reveal>
              <PortfolioTerminal projectCount={5} />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-50">
        <div className="container">
          <div className="mb-6 lg:mb-16" data-reveal>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-heading-lg text-gray-900">
              Compétences
            </h2>

            <button
              type="button"
              onClick={() => setSkillSoundEnabled((previous) => !previous)}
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
              Je conçois et développe des applications Full Stack,
              de l'interface utilisateur à l'architecture serveur,
              en intégrant la sécurité, les tests et le déploiement.
              Mon parcours professionnel enrichit cette approche
              technique par la rigueur, l'autonomie, le sens du
              service et le travail en équipe.
            </p>
          </div>

          {/* Mobile interactive skills */}
          <div className="mb-8 lg:hidden">
            <MobileSkillKeyboard onPlay={playNote} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {/* Frontend */}
            <SkillCard
              icon={<Code2 size={24} />}
              title="Frontend"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.DO) : undefined}
              description="Développement d'interfaces modernes et interactives"
              skills={[
                "HTML5",
                "CSS3",
                "JavaScript",
                "TypeScript",
                "React",
                "Next.js",
                "Tailwind CSS",
                "Material UI",
                "Bootstrap",
              ]}
            />

            {/* Backend */}
            <SkillCard
              icon={<Server size={24} />}
              title="Backend"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.RE) : undefined}
              description="Architecture serveur et logique métier"
              skills={[
                "Node.js",
                "Express",
                "NestJS",
                "API REST",
                "Supabase",
                "Server Actions",
                "CRUD",
                "Validation des données",
              ]}
            />

            {/* Bases de données et sécurité */}
            <SkillCard
              icon={<Database size={24} />}
              title="Données & Sécurité"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.MI) : undefined}
              color="green"
              description="Modélisation, gestion et protection des données"
              skills={[
                "PostgreSQL",
                "MySQL",
                "MongoDB",
                "SQL Server",
                "Migrations SQL",
                "RLS",
                "RPC",
                "Authentification",
                "Permissions",
              ]}
            />

            {/* Web et Mobile */}
            <SkillCard
              icon={<Smartphone size={24} />}
              title="Web & Mobile"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.FA) : undefined}
              description="Développement d'applications multiplateformes"
              skills={[
                "Responsive Design",
                "Mobile First",
                "PWA",
                "Service Workers",
                "Web App Manifest",
                "Capacitor",
                "Android Studio",
                "ADB",
              ]}
            />

            {/* DevOps et Infrastructure */}
            <SkillCard
              icon={<Container size={24} />}
              title="DevOps & Infrastructure"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.SOL) : undefined}
              color="cyan"
              description="Déploiement et administration d'environnements serveur"
              skills={[
                "Docker",
                "Docker Compose",
                "Linux",
                "Ubuntu",
                "SSH",
                "Tailscale",
                "HTTPS",
                "Auto-hébergement",
              ]}
            />


            {/* Outils et Méthodologie */}
            <SkillCard
              icon={<Zap size={24} />}
              title="Outils & Méthodologie"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.LA) : undefined}
              description="Qualité logicielle et organisation du développement"
              skills={[
                "Git",
                "GitHub",
                "GitLab",
                "VS Code",
                "Postman",
                "Tests automatisés",
                "Agile",
                "Jira",
                "Figma",
                "UX/UI",
              ]}
            />

            {/* Intelligence artificielle */}
            <SkillCard
              icon={<BrainCircuit size={24} />}
              title="Intelligence artificielle"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.SI) : undefined}
              color="violet"
              description="Développement assisté par IA, agents et expérimentation de modèles locaux"
              skills={[
                "GPT / Codex",
                "Gemini / Gemini CLI",
                "Ollama",
                "IA locale",
                "Développement assisté par IA",
              ]}
            />

            {/* Compétences humaines */}
            <SkillCard
              icon={<Users size={24} />}
              title="Compétences humaines"
              onPlay={isDesktop ? () => playNote(SKILL_NOTES.DO_HIGH) : undefined}
              color="orange"
              description="Compétences professionnelles transférables acquises dans le soin et la distribution"
              skills={[
                "Rigueur",
                "Écoute active",
                "Adaptabilité",
                "Travail en équipe",
                "Autonomie",
                "Gestion des priorités",
                "Sens du service",
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="container">
          <div className="mb-16" data-reveal>
            <h2 className="text-heading-lg text-gray-900">Projets</h2>

          <div className="section-title-line mt-4 mb-6 h-1 w-35 rounded-full bg-linear-to-r from-sky-500 to-indigo-500" />
          <p className="text-body text-gray-600 max-w-2xl leading-relaxed text-justify hyphens-auto">
            Découvrez mes réalisations, de l'intégration
            d'interfaces à la conception d'applications Full Stack
            complètes. Ces projets illustrent la mise en pratique
            de mes compétences techniques et ma capacité à
            transformer un besoin en solution fonctionnelle.
          </p>
        </div>

        <div className="space-y-16 lg:space-y-20">
          <div className="space-y-12 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-6 lg:p-8">
            <TemporalisShowcase />
            <TemporalisMobileShowcase />
          </div>

          <div>
            <h3 className="text-heading-md text-gray-900">
              Autres réalisations
            </h3>

            <div className="section-title-line mt-4 mb-6 h-1 w-35 rounded-full bg-linear-to-r from-sky-500 to-indigo-500" />

            <p className="text-body text-gray-600">
              Mes projets de développement et d'intégration web.
            </p>
          </div>

          {/* Project 1: Kine Site */}
          <ProjectCard
            title="Kine Site"
            category="Site vitrine fictif"
            description="Un site vitrine fictif pour un cabinet de kinésithérapie à Lagord. Ce projet m'a permis de reprendre une structure professionnelle complète : pages de présentation, informations pratiques, tarifs, contact, responsive design et optimisation SEO."
            highlights={[
              "Projet de mise en situation",
              "Pages HTML structurées",
              "SEO et responsive design",
            ]}
            technologies={[
              "HTML5",
              "CSS3",
              "JavaScript",
              "Responsive Design",
              "SEO",
            ]}
            link="https://will17lr.github.io/kine-site/"
            github="https://github.com/will17lr/kine-site"
            image={`${import.meta.env.BASE_URL}images/kine-project.png`}
          />

          {/* Project 2: La Hora */}
          <ProjectCard
            title="La Hora"
            category="Application fullstack"
            description="Application web complète pour un bar à La Rochelle : site vitrine, carte interactive matin/soir, réservation client, formulaire de contact et interface d'administration sécurisée."
            highlights={[
              "Carte dynamique matin/soir",
              "Réservations et messages clients",
              "Dashboard admin avec CRUD produits",
            ]}
            technologies={[
              "Node.js",
              "Express",
              "EJS",
              "MongoDB",
              "Tailwind CSS",
              "Nodemailer",
              "Netlify Functions",
            ]}
            link="https://la-hora.netlify.app/"
            github="https://github.com/will17lr/La_Hora"
            image={`${import.meta.env.BASE_URL}images/la-hora-project.png`}
            reverse
          />

          {/* Project 3: Renter Car */}
          <ProjectCard
            title="Renter Car"
            category="Frontend"
            description="Intégration responsive d’une interface de location de véhicules à partir d’une maquette. Le projet affiche dynamiquement les véhicules depuis des données JSON, avec tri, pages dédiées et adaptation mobile/tablette."
            highlights={[
              "Affichage depuis données JSON",
              "Tri dynamique des véhicules",
              "Cartes générées côté client",
            ]}
            technologies={[
              "HTML5",
              "CSS3",
              "JavaScript",
              "Bootstrap",
              "Fetch API",
              "JSON",
            ]}
            link="https://will17lr.github.io/Renter-car/"
            github="https://github.com/will17lr/Renter-car"
            image={`${import.meta.env.BASE_URL}images/renter-car-project.png`}
          />

          {/* Project 4: Memory Game */}
          <ProjectCard
            title="Memory - Mini Jeu"
            category="Jeu web"
            description="Un mini-jeu Memory interactif développé avec React et TypeScript. Ce jeu démontre ma capacité à créer des composants dynamiques, gérer la logique de jeu et proposer une expérience utilisateur engageante. Testez votre mémoire avec ce jeu classique revisité !"
            highlights={[
              "Composants React typés",
              "Gestion de la logique de jeu",
              "Interface responsive avec Vite",
            ]}
            technologies={[
              "React",
              "TypeScript",
              "Vite",
              "CSS3",
              "Logique de Jeu",
            ]}
            link="https://will17lr.github.io/memory/"
            github="https://github.com/will17lr/memory"
            image={`${import.meta.env.BASE_URL}images/memory-project.png`}
            reverse
          />
        </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="parcours"
        className="scroll-mt-16 overflow-x-hidden bg-gray-50 py-20"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
          <h2 className="mb-12 text-heading-lg text-gray-900">Expérience</h2>

          <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
            {/* Current Experience */}
            <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
              <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-orange-500 shadow"></span>

              <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="wrap-break-word text-heading-md text-gray-900">
                    Développeur Web Full Stack junior
                  </h3>

                  <p className="text-body font-medium text-blue-700">Citopia</p>
                </div>

                <DateBadge start="Sept. 2025" end="Déc. 2025" />
              </div>

              <ul className="space-y-2 text-body text-gray-600">
                <li>• Front-end : React, TypeScript, CSS</li>
                <li>• Back-end : Node.js, Express</li>
                <li>• Conception et intégration d'interfaces web</li>
                <li>
                  • Travail en méthode Agile avec Jira au sein d'une équipe de 5
                  personnes
                </li>
              </ul>
            </div>

            {/* Past Experience */}
            <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
              <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-blue-700 shadow"></span>

              <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="wrap-break-word text-heading-md text-gray-900">
                    Technicien de Base de Données
                  </h3>

                  <p className="text-body font-medium text-blue-700">Tibco</p>
                </div>

                <DateBadge start="Fév. 2003" end="Mai 2003" />
              </div>

              <ul className="space-y-2 text-body text-gray-600">
                <li>• Application SQL Server 2000</li>
                <li>• Analyses DATA</li>
                <li>• Création DTS</li>
                <li>• Automatisation de requêtes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Formation Section */}
      <section className="overflow-x-hidden py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-heading-lg text-gray-900" data-reveal>
            Formation
          </h2>

          <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
            {/* Current Formation */}
            <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
              <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-orange-500 shadow"></span>

              <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="wrap-break-word text-heading-md text-gray-900">
                    Formation DWWM
                  </h3>

                  <p className="text-body font-medium text-blue-700">
                    Afec La Rochelle
                  </p>
                </div>

                <DateBadge start="Mars 2025" end="Déc. 2025" />
              </div>

              <p className="mb-3 text-body text-gray-600">
                Développeur Web et Web Mobile
              </p>

              <ul className="space-y-2 text-small text-gray-600">
                <li>• HTML5 / CSS3 / JavaScript</li>
                <li>• Responsive design mobile-first</li>
                <li>• Bootstrap, Git & GitHub</li>
                <li>• Notions : API REST, Node.js, MySQL</li>
              </ul>
            </div>

            {/* Past Formation */}
            <div className="relative rounded-lg border border-gray-200 bg-white p-5 transition-shadow hover:shadow-lg sm:p-6">
              <span className="absolute -left-8.25 top-7 h-3.5 w-3.5 rounded-full border-4 border-white bg-blue-700 shadow"></span>

              <div className="mb-4 flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="wrap-break-word text-heading-md text-gray-900">
                    TSIG
                  </h3>

                  <p className="text-body font-medium text-blue-700">
                    Afpa Marseille
                  </p>
                </div>

                <DateBadge start="Juin 2002" end="Mai 2003" />
              </div>

              <ul className="space-y-2 text-small text-gray-600">
                <li>• Développement COBOL IBM</li>
                <li>• PowerBuilder</li>
                <li>• Analyse et traitement de données</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-linear-to-br from-blue-700 to-blue-900"
      >
        <div className="container text-center" data-reveal>
          <h2 className="text-heading-lg text-white mb-4">
            Travaillons ensemble
          </h2>
          <p className="text-body text-blue-100 mb-8 max-w-2xl mx-auto">
            Je suis ouvert à de nouvelles opportunités et projets intéressants.
            N'hésitez pas à me contacter !
          </p>

          <div className="mx-auto grid w-full max-w-md grid-cols-1 gap-4 sm:max-w-3xl sm:grid-cols-2 xl:max-w-4xl xl:grid-cols-3 2xl:max-w-6xl 2xl:grid-cols-5">
            <a
              href="mailto:w.vogler@outlook.fr"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 py-3 font-medium text-blue-700 transition-colors hover:bg-gray-100"
            >
              <Mail size={20} />
              w.vogler@outlook.fr
            </a>
            <a
              href="tel:+33636423000"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-white px-5 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Phone size={20} />
              06 36 42 30 00
            </a>
            <a
              href={cvRequestLink}
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-orange-300 px-5 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <FileText size={20} />
              CV sur demande
            </a>
            <a
              href="https://github.com/will17lr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-white px-5 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Github size={20} />
              GitHub
            </a>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-white px-5 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container text-center text-small">
          <p>
            © {currentYear} Wilfried VOGLER - Développeur Web Full Stack junior.
            Tous droits réservés.
          </p>
          <p className="mt-2">
            Créé avec React, Tailwind CSS et passion pour le code propre.
          </p>
        </div>
      </footer>
    </div>
  );
}
