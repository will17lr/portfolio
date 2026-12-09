import CareerCard from "@/components/CareerCard";
import { education } from "@/data/career";

export default function EducationSection() {
  return (
    <section id="formations" className="overflow-x-hidden py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="mb-8 text-heading-md text-gray-900" data-reveal>
          Formations
        </h3>

        <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
          {education.map(entry => (
            <CareerCard key={entry.id} entry={entry} variant="education" />
          ))}
        </div>
      </div>
    </section>
  );
}
