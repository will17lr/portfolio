import {
    Smartphone,
    CheckCircle2,
    Code2,
  } from "lucide-react";
  
  const imagePath = `${import.meta.env.BASE_URL}images/temporalis/`;
  
  const technologies = [
    "React",
    "TypeScript",
    "Capacitor",
    "Android Studio",
    "Supabase",
  ];
  
  export default function TemporalisMobileShowcase() {
    return (
      <article
        className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:grid-cols-[1fr_2fr] lg:gap-12"
        data-reveal
      >
        {/* Capture Android */}
        <div className="flex justify-center">
          <div className="w-full max-w-60 rounded-4xl border-4 border-slate-700 bg-slate-900 p-2 shadow-xl">
            <img
              src={`${imagePath}temporalis-mobile-v1-home.jpg`}
              alt="Première interface Android de Temporalis Mobile V1"
              className="w-full rounded-[1.4rem] object-contain"
              loading="lazy"
            />
          </div>
        </div>
  
        {/* Présentation */}
        <div className="min-w-0 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-orange-500">
              <Smartphone size={18} />
              Application Android
            </span>
  
            <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
              En développement
            </span>
          </div>
  
          <h3 className="text-3xl font-bold text-gray-900">
            Temporalis Mobile V1
          </h3>
  
          <p className="leading-relaxed text-gray-600">
            Application Android dédiée à la consultation et à
            la gestion du patrimoine familial, conçue pour
            proposer une expérience adaptée aux usages mobiles.
          </p>
  
          <p className="leading-relaxed text-gray-600">
            Développée indépendamment de la version Web
            responsive, cette application repose sur Capacitor
            et Android Studio.
          </p>
  
          {/* État du développement */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">
              Développement en cours
            </h4>
  
            <div className="flex items-center gap-3 text-gray-600">
              <CheckCircle2
                size={18}
                className="shrink-0 text-green-600"
              />
              Première interface mobile
            </div>
  
            <div className="flex items-center gap-3 text-gray-600">
              <CheckCircle2
                size={18}
                className="shrink-0 text-green-600"
              />
              Navigation entre les écrans
            </div>
  
            <div className="flex items-center gap-3 text-gray-600">
              <Code2
                size={18}
                className="shrink-0 text-orange-500"
              />
              Intégration des données et fonctionnalités métier
            </div>
          </div>
  
          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-sm text-blue-700"
              >
                {technology}
              </span>
            ))}
          </div>
  
          <p className="text-sm italic text-gray-500">
            Aperçu de la première interface de développement.
            Application non disponible au public actuellement.
          </p>
        </div>
      </article>
    );
  }