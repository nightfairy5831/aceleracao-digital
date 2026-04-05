import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { stats } from "@/data/mockData";

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Blur Decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container-max px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="mb-6">
              <span className="badge-accent">🚀 Transformação em 90 Dias</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Do <span className="gradient-text">Zero ao Especialista</span> em{" "}
              <span className="gradient-text">Marketing Digital</span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Aprenda as estratégias que geraram mais de R$58.9 milhões em faturamento para
              nossos alunos. Funis de vendas, tráfego pago, copywriting e muito mais.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/checkout" className="gradient-btn inline-flex items-center gap-2 justify-center">
                Começar Agora
                <ArrowRightIcon size={18} />
              </Link>
              <button className="gradient-btn-outline inline-flex items-center gap-2 justify-center">
                Ver Depoimentos
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-2xl md:text-3xl font-bold gradient-text">
                    {stat.valor}
                  </p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 md:h-full hidden lg:block">
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=700&fit=crop"
              alt="Marketing Digital"
              fill
              className="object-cover rounded-2xl shadow-2xl"
              priority
            />
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 max-w-xs">
              <p className="text-sm font-semibold text-gray-900 mb-2">
                "Aumentei em 340% em 6 meses"
              </p>
              <p className="text-xs text-gray-600">Marina Silva, São Paulo</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
