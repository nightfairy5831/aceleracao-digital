import TestimonialCard from "@/components/TestimonialCard";
import { testemunhos } from "@/data/mockData";

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-white" id="depoimentos">
      <div className="container-max px-4">
        <div className="text-center mb-16">
          <span className="badge">⭐ Depoimentos</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            Veja o Que Nossos Alunos Dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mais de 12 mil alunos já transformaram seus negócios com nossas estratégias.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testemunhos.map((testemunho) => (
            <TestimonialCard key={testemunho.id} testemunho={testemunho} />
          ))}
        </div>
      </div>
    </section>
  );
}
