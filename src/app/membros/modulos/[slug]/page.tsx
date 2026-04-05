import Link from "next/link";
import Image from "next/image";
import { modulos } from "@/data/mockData";
import { PlayIcon, CheckIcon, ArrowLeftIcon } from "@/components/Icons";

interface ModulePageProps {
  params: {
    slug: string;
  };
}

export default function ModulePage({ params }: ModulePageProps) {
  const modulo = modulos.find((m) => m.slug === params.slug);

  if (!modulo) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 pb-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Módulo Não Encontrado</h1>
          <Link href="/membros/modulos" className="text-primary-600 hover:text-primary-700">
            Voltar para Módulos →
          </Link>
        </div>
      </div>
    );
  }

  const completedLessons = modulo.aulas?.filter((a) => a.concluida).length || 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        <Link
          href="/membros/modulos"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeftIcon size={18} />
          Voltar para Módulos
        </Link>

        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Image */}
          <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={modulo.thumbnail}
              alt={modulo.titulo}
              fill
              className="object-cover"
            />
          </div>

          {/* Info */}
          <div>
            <span className="badge mb-4">Módulo {modulo.id} de {modulos.length}</span>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{modulo.titulo}</h1>
            <p className="text-lg text-gray-600 mb-6">{modulo.descricao}</p>

            <div className="space-y-3 mb-8">
              {[
                { label: "Duração", value: modulo.duracao },
                { label: "Total de Aulas", value: `${modulo.totalAulas} aulas` },
                { label: "Seu Progresso", value: `${completedLessons}/${modulo.aulas?.length} completas` },
              ].map((item, i) => (
                <div key={i} className="flex justify-between text-gray-700">
                  <span className="font-semibold">{item.label}:</span>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-2 text-sm">
                <span className="font-medium">Progresso do Módulo</span>
                <span className="text-primary-600 font-bold">
                  {Math.round((completedLessons / (modulo.aulas?.length || 1)) * 100)}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-primary transition-all duration-500"
                  style={{
                    width: `${(completedLessons / (modulo.aulas?.length || 1)) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Lessons */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Aulas</h2>
          <div className="space-y-3">
            {modulo.aulas?.map((aula) => (
              <div
                key={aula.id}
                className={`card-hover p-4 flex items-center gap-4 ${
                  aula.concluida ? "bg-primary-50" : "bg-white"
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    aula.concluida
                      ? "bg-primary-100 text-primary-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {aula.tipo === "video" ? (
                    <PlayIcon size={20} />
                  ) : aula.tipo === "pdf" ? (
                    <span className="text-sm font-bold">PDF</span>
                  ) : (
                    <span className="text-sm font-bold">?</span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{aula.titulo}</p>
                  <p className="text-sm text-gray-600">{aula.duracao}</p>
                </div>

                {/* Check */}
                {aula.concluida && (
                  <CheckIcon size={24} className="text-primary-600 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
