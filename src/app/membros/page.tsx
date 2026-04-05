import Link from "next/link";
import ProgressBar from "@/components/ProgressBar";
import ModuleCard from "@/components/ModuleCard";
import { modulos } from "@/data/mockData";
import { TrophyIcon, ClockIcon, BookOpenIcon } from "@/components/Icons";

export default function MembersDashboard() {
  const firstModule = modulos[0];
  const completedLessons = firstModule.aulas?.filter((a) => a.concluida).length || 0;
  const progress = firstModule.aulas?.length
    ? (completedLessons / firstModule.aulas.length) * 100
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        {/* Welcome Banner */}
        <div className="bg-gradient-primary text-white rounded-lg p-8 mb-12">
          <h1 className="text-3xl font-bold mb-2">Bem-vindo(a)! 🎉</h1>
          <p className="text-white/80 mb-6">
            Você está fazendo parte da comunidade AceleraçãoDigital. Vamos começar sua jornada de transformação.
          </p>
          <Link href="/membros/modulos" className="inline-block bg-white text-primary-600 font-bold px-6 py-2 rounded-full hover:bg-gray-100 transition-colors">
            Acessar Cursos
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: BookOpenIcon, label: "Módulos Disponíveis", valor: "8" },
            { icon: ClockIcon, label: "Tempo Total", valor: "22h 35min" },
            { icon: TrophyIcon, label: "Progresso", valor: "12%" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Icon size={24} className="text-primary-600" />
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.valor}</p>
              </div>
            );
          })}
        </div>

        {/* Current Module */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Seu Progresso Atual</h2>
          <div className="card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">{firstModule.titulo}</h3>
            <ProgressBar
              percentage={progress}
              label={`${completedLessons}/${firstModule.aulas?.length} aulas completas`}
              showLabel={true}
            />
            <Link
              href={`/membros/modulos/${firstModule.slug}`}
              className="inline-block mt-6 gradient-btn text-sm"
            >
              Continuar Aprendendo →
            </Link>
          </div>
        </div>

        {/* All Modules Preview */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Todos os Módulos</h2>
            <Link href="/membros/modulos" className="text-primary-600 font-semibold hover:text-primary-700">
              Ver todos →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modulos.slice(0, 4).map((modulo) => (
              <ModuleCard key={modulo.id} modulo={modulo} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
