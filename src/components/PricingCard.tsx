import Link from "next/link";
import { CheckIcon } from "./Icons";
import type { Plano } from "@/data/mockData";

interface PricingCardProps {
  plano: Plano;
  isHighlighted?: boolean;
}

export default function PricingCard({
  plano,
  isHighlighted = false,
}: PricingCardProps) {
  return (
    <div
      className={`rounded-2xl transition-all duration-300 ${
        isHighlighted
          ? "bg-gradient-primary text-white shadow-2xl scale-105 p-8"
          : "bg-white text-gray-900 shadow-sm border border-gray-100 hover:shadow-lg p-8"
      }`}
    >
      {/* Badge */}
      {isHighlighted && (
        <div className="inline-block bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
          MAIS POPULAR
        </div>
      )}

      {/* Plan Name */}
      <h3 className="text-2xl font-bold mb-2">{plano.nome}</h3>

      {/* Price */}
      <div className="mb-6">
        <span className="text-4xl font-bold">R${plano.preco}</span>
        <p className={`text-sm mt-2 ${isHighlighted ? "text-white/80" : "text-gray-600"}`}>
          {plano.parcelamento}
        </p>
      </div>

      {/* CTA Button */}
      <Link
        href="/checkout"
        className={`block w-full text-center font-semibold py-3 px-6 rounded-full mb-8 transition-transform duration-300 hover:scale-105 active:scale-95 ${
          isHighlighted
            ? "bg-white text-primary-600 hover:bg-gray-100"
            : "bg-gradient-primary text-white hover:bg-primary-700"
        }`}
      >
        {plano.ctaLabel}
      </Link>

      {/* Benefits */}
      <ul className="space-y-3">
        {plano.beneficios.map((beneficio, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <CheckIcon
                size={20}
                className={isHighlighted ? "text-white" : "text-primary-600"}
              />
            </div>
            <span className="text-sm">{beneficio}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
