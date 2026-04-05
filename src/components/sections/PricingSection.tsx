import PricingCard from "@/components/PricingCard";
import { planos } from "@/data/mockData";

export default function PricingSection() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-max px-4">
        <div className="text-center mb-16">
          <span className="badge">💰 Investimento</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            Escolha Seu Plano
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dois planos para você escolher. Ambos com garantia de 30 dias.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {planos.map((plano) => (
            <PricingCard
              key={plano.id}
              plano={plano}
              isHighlighted={plano.destaque}
            />
          ))}
        </div>

        <div className="mt-12 text-center bg-white rounded-lg p-8 border border-gray-200">
          <p className="text-gray-700 mb-2">
            <strong>Dúvida entre os planos?</strong>
          </p>
          <p className="text-sm text-gray-600">
            O plano "Aceleração Completa" inclui todos os 8 módulos + bônus. O plano "Essencial" inclui os 2 primeiros módulos. Comece com o que funcionar melhor para você!
          </p>
        </div>
      </div>
    </section>
  );
}
