import CareerCard from "@/components/CareerCard";
import { experiences } from "@/data/career";

export default function ExperienceSection() {
  return (
    <section id="experience" className="overflow-x-hidden py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" data-reveal>
        <h3 className="mb-8 text-heading-md text-gray-900">
          Expérience professionnelle
        </h3>

        <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
          {experiences.map(entry => (
            <CareerCard key={entry.id} entry={entry} variant="experience" />
          ))}
        </div>
      </div>
    </section>
  );
}
