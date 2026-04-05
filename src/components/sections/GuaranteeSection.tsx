import { ShieldIcon, HeartIcon, CheckIcon } from "@/components/Icons";

export default function GuaranteeSection() {
  return (
    <section className="section-padding bg-gradient-primary text-white">
      <div className="container-max px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldIcon size={32} className="text-accent-500" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Garantia de 30 Dias
          </h2>

          <p className="text-lg text-white/80 mb-8">
            Se você não estiver 100% satisfeito com o curso nos primeiros 30 dias,
            devolvemos seu dinheiro. Sem questionamentos. Sem burocracias.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[
              "Acesso completo por 30 dias",
              "Reembolso rápido e fácil",
              "Sem perguntas chatas",
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckIcon size={24} className="text-accent-500 flex-shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-6">
            <p className="text-white/80 text-sm">
              <HeartIcon size={20} className="inline-block text-accent-500 mr-2" />
              Queremos que você ame o curso. Se não amar, você ganha seu dinheiro de volta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
