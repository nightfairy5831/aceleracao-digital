import Image from "next/image";
import Link from "next/link";
import { PlayIcon, LockIcon, ClockIcon } from "./Icons";
import type { Modulo } from "@/data/mockData";

interface ModuleCardProps {
  modulo: Modulo;
}

export default function ModuleCard({ modulo }: ModuleCardProps) {
  const completedLessons = modulo.aulas?.filter((a) => a.concluida).length || 0;
  const progressPercentage = modulo.aulas?.length
    ? (completedLessons / modulo.aulas.length) * 100
    : 0;

  return (
    <Link href={modulo.bloqueado ? "#" : `/membros/modulos/${modulo.slug}`}>
      <div
        className={`card-hover overflow-hidden cursor-pointer ${
          modulo.bloqueado ? "opacity-70" : ""
        }`}
      >
        {/* Thumbnail */}
        <div className="relative h-40 bg-gray-200 overflow-hidden rounded-lg mb-4">
          <Image
            src={modulo.thumbnail}
            alt={modulo.titulo}
            fill
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
          {modulo.bloqueado ? (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <LockIcon size={40} className="text-white" />
            </div>
          ) : (
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
              <PlayIcon size={40} className="text-white" />
            </div>
          )}
        </div>

        {/* Content */}
        <h3 className="font-bold text-gray-900 mb-2">{modulo.titulo}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {modulo.descricao}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <ClockIcon size={16} />
            <span>{modulo.duracao}</span>
          </div>
          <div className="flex items-center gap-1">
            <PlayIcon size={16} />
            <span>{modulo.totalAulas} aulas</span>
          </div>
        </div>

        {/* Progress Bar */}
        {!modulo.bloqueado && modulo.aulas?.length ? (
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-medium text-gray-700">Progresso</span>
              <span className="text-xs font-semibold text-primary-600">
                {completedLessons}/{modulo.aulas.length}
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-primary transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-accent-600 text-sm font-semibold">
            <LockIcon size={16} />
            <span>Bloqueado</span>
          </div>
        )}
      </div>
    </Link>
  );
}
