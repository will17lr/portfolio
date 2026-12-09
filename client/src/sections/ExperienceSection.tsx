import CareerCard from "@/components/CareerCard";
import { experiences } from "@/data/career";

export default function ExperienceSection() {
  return (
    <section
      id="parcours"
      className="scroll-mt-16 overflow-x-hidden bg-gray-50 py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <h2 className="mb-12 text-heading-lg text-gray-900">Expérience</h2>

        <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
          {experiences.map(entry => (
            <CareerCard key={entry.id} entry={entry} variant="experience" />
          ))}
        </div>
      </div>
    </section>
  );
}
