import Image from "next/image";
import Link from "next/link";
import { instrutor } from "@/data/mockData";
import { CheckIcon, ArrowRightIcon } from "@/components/Icons";

export default function SobrePage() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container-max px-4">
        <Link href="/" className="text-primary-600 hover:text-primary-700 mb-8 inline-block">
          ← Voltar
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <div className="relative h-96">
            <Image
              src={instrutor.foto}
              alt={instrutor.nome}
              fill
              className="object-cover rounded-2xl shadow-2xl"
            />
          </div>

          {/* Content */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{instrutor.nome}</h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{instrutor.bio}</p>

            <div className="space-y-4 mb-8">
              {instrutor.credenciais.map((credencial, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckIcon size={20} className="text-primary-600 flex-shrink-0" />
                  <span className="text-gray-700">{credencial}</span>
                </div>
              ))}
            </div>

            <Link
              href="/checkout"
              className="inline-flex items-center gap-2 gradient-btn"
            >
              Começar Agora
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-card rounded-lg p-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Números Que Falam</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {instrutor.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold gradient-text mb-2">{stat.valor}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Journey */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">A Jornada</h2>
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm border border-gray-100 p-8">
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Comecei do zero, sem conhecimento em marketing digital. Através de muito estudo,
                testes e erros, aprendi as estratégias que transformam negócios.
              </p>
              <p>
                Nos últimos 10 anos, ajudei mais de 12 mil pessoas a criar e escalar seus
                negócios online, gerando um faturamento combinado de mais de R$58.9 milhões.
              </p>
              <p>
                Hoje, minha missão é democratizar o conhecimento de marketing digital,
                tornando-o acessível para qualquer pessoa disposta a aprender.
              </p>
              <p>
                Acredito que com as estratégias certas, dedicação e mentalidade certa,
                qualquer pessoa pode criar um negócio de sucesso online.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
