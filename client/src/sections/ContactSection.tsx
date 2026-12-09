import { Mail, Phone, FileText, Github, Linkedin } from "lucide-react";

import {
  email,
  phoneNumber,
  phoneDisplay,
  githubUrl,
  linkedInUrl,
  cvRequestLink,
} from "@/data/profile";

export default function ContactSection() {
  return (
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
            href={`mailto:${email}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 py-3 font-medium text-blue-700 transition-colors hover:bg-gray-100"
          >
            <Mail size={20} />
            {email}
          </a>
          <a
            href={`tel:${phoneNumber}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-white px-5 py-3 font-medium text-white transition-colors hover:bg-white/10"
          >
            <Phone size={20} />
            {phoneDisplay}
          </a>
          <a
            href={cvRequestLink}
            className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-orange-300 px-5 py-3 font-medium text-white transition-colors hover:bg-white/10"
          >
            <FileText size={20} />
            CV sur demande
          </a>
          <a
            href={githubUrl}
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
  );
}
