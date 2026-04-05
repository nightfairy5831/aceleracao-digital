import Link from "next/link";
import CountdownTimer from "@/components/CountdownTimer";
import { ArrowRightIcon } from "@/components/Icons";

export default function UrgencyCTASection() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-500">
      <div className="container-max px-4 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Pronto para Transformar Seu Negócio?
        </h2>

        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Junte-se a mais de 12 mil empreendedores que já aumentaram seu faturamento com nossas
          estratégias.
        </p>

        <div className="max-w-md mx-auto mb-12">
          <CountdownTimer
            durationHours={24}
            label="Esta oferta especial desaparece em:"
          />
        </div>

        <Link
          href="/checkout"
          className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-10 py-4 rounded-full text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
        >
          Quero Começar Agora
          <ArrowRightIcon size={20} />
        </Link>

        <p className="mt-6 text-sm text-white/70">
          ✓ Acesso imediato • ✓ Garantia de 30 dias • ✓ Suporte por email
        </p>
      </div>
    </section>
  );
}
