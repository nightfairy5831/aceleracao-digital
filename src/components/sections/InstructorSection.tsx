import Image from "next/image";
import { instrutor } from "@/data/mockData";
import { CheckIcon } from "@/components/Icons";

export default function InstructorSection() {
  return (
    <section className="section-padding bg-gradient-hero">
      <div className="container-max px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="hidden lg:block relative">
            <div className="relative h-96 w-80 mx-auto">
              <Image
                src={instrutor.foto}
                alt={instrutor.nome}
                fill
                className="object-cover rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent-500 text-white rounded-xl p-6 shadow-lg max-w-xs">
              <p className="font-bold text-lg mb-2">
                {instrutor.stats[2].valor}
              </p>
              <p className="text-sm">{instrutor.stats[2].label}</p>
            </div>
          </div>

          {/* Content */}
          <div className="text-white">
            <span className="badge-accent">👨‍🏫 Quem Ensina</span>

            <h2 className="text-3xl md:text-4xl font-bold mt-6 mb-4">
              {instrutor.nome}
            </h2>

            <p className="text-lg text-white/80 mb-6 leading-relaxed">
              {instrutor.bio}
            </p>

            {/* Credentials */}
            <div className="mb-8">
              <h3 className="font-semibold text-white mb-4">Credenciais</h3>
              <ul className="space-y-2">
                {instrutor.credenciais.map((credencial, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckIcon size={20} className="text-accent-500 flex-shrink-0" />
                    <span className="text-white/80">{credencial}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {instrutor.stats.map((stat, index) => (
                <div key={index}>
                  <p className="text-2xl font-bold text-accent-500">
                    {stat.valor}
                  </p>
                  <p className="text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
