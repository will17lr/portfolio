import CareerCard from "@/components/CareerCard";
import { education } from "@/data/career";

export default function EducationSection() {
  return (
    <section className="overflow-x-hidden py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-heading-lg text-gray-900" data-reveal>
          Formation
        </h2>

        <div className="relative space-y-8 border-l-2 border-blue-100 pl-5 sm:pl-6">
          {education.map(entry => (
            <CareerCard key={entry.id} entry={entry} variant="education" />
          ))}
        </div>
      </div>
    </section>
  );
}
