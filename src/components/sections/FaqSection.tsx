import FaqAccordion from "@/components/FaqAccordion";
import { faqs } from "@/data/mockData";

export default function FaqSection() {
  return (
    <section className="section-padding bg-white" id="faq">
      <div className="container-max px-4">
        <div className="text-center mb-16">
          <span className="badge">❓ Dúvidas</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Respondemos as dúvidas mais comuns sobre o curso, acesso e suporte.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <FaqAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
