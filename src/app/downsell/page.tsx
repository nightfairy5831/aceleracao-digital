"use client";

import { useRouter } from "next/navigation";
import { downsellOffer } from "@/data/mockData";
import { CheckIcon } from "@/components/Icons";

export default function DownsellPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-accent text-gray-900 pt-24 pb-12">
      <div className="container-max px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Headline */}
          <span className="badge mb-4 inline-block">📚 ÚLTIMA OFERTA</span>
          <h1 className="text-4xl font-bold mb-6">Espera... Temos Um E-book Para Você!</h1>
          <p className="text-xl text-gray-700 mb-8">
            Não quer a mentoria? Veja este guia prático por uma fração do preço.
          </p>

          {/* Offer Details */}
          <div className="bg-white rounded-lg p-8 mb-8 text-left shadow-xl">
            <h2 className="text-2xl font-bold mb-2 text-gray-900">
              {downsellOffer.titulo}
            </h2>
            <p className="text-gray-700 mb-6">{downsellOffer.descricao}</p>

            <ul className="space-y-3 mb-6">
              {downsellOffer.beneficios.map((beneficio, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckIcon size={20} className="text-primary-600 flex-shrink-0" />
                  <span className="text-gray-700">{beneficio}</span>
                </li>
              ))}
            </ul>

            <div className="bg-gradient-primary text-white rounded-lg p-4">
              <p className="text-3xl font-bold mb-1">R${downsellOffer.preco}</p>
              <p className="text-white/90 text-sm">Acesso imediato</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => router.push("/obrigado")}
              className="w-full bg-primary-600 text-white font-bold py-4 rounded-full hover:bg-primary-700 transition-colors"
            >
              {downsellOffer.ctaLabel}
            </button>

            <button
              onClick={() => router.push("/obrigado")}
              className="w-full border-2 border-gray-900 text-gray-900 font-bold py-4 rounded-full hover:bg-gray-100 transition-colors"
            >
              Pular Por Enquanto
            </button>
          </div>

          {/* Note */}
          <p className="text-sm text-gray-700">
            💡 Este e-book contém os 10 funis que mais convertem no mercado hoje
          </p>
        </div>
      </div>
    </div>
  );
}
