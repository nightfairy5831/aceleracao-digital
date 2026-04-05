import {
  ZapIcon,
  UsersIcon,
  TrophyIcon,
  ShieldIcon,
  ClockIcon,
  HeartIcon,
} from "@/components/Icons";
import { benefits } from "@/data/mockData";

const iconMap = {
  zap: ZapIcon,
  users: UsersIcon,
  trophy: TrophyIcon,
  shield: ShieldIcon,
  clock: ClockIcon,
  heart: HeartIcon,
};

export default function BenefitsSection() {
  return (
    <section className="section-padding bg-gradient-card" id="beneficios">
      <div className="container-max px-4">
        <div className="text-center mb-16">
          <span className="badge">✨ Diferenciais</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            O Que Você Vai Ganhar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mais que conhecimento, você ganha ferramentas, comunidade e suporte para seu sucesso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon as keyof typeof iconMap];
            return (
              <div key={index} className="card-hover">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.titulo}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.descricao}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
