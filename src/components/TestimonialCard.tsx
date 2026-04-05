import { StarIcon } from "./Icons";
import type { Testemunho } from "@/data/mockData";

interface TestimonialCardProps {
  testemunho: Testemunho;
}

export default function TestimonialCard({ testemunho }: TestimonialCardProps) {
  return (
    <div className="card-hover">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testemunho.estrelas }).map((_, i) => (
          <StarIcon key={i} size={16} className="text-accent-500" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-gray-700 text-sm mb-4 leading-relaxed italic">
        "{testemunho.citacao}"
      </p>

      {/* Author Info */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-bold">
          {testemunho.avatar}
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            {testemunho.nome}
          </p>
          <p className="text-gray-500 text-xs">
            {testemunho.papel} - {testemunho.cidade}
          </p>
        </div>
      </div>

      {/* Result Badge */}
      {testemunho.resultado && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-accent-600 font-semibold text-sm">
            {testemunho.resultado}
          </p>
        </div>
      )}
    </div>
  );
}
