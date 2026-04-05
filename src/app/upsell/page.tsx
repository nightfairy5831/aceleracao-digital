"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import CountdownTimer from "@/components/CountdownTimer";
import { upsellOffer } from "@/data/mockData";
import { CheckIcon } from "@/components/Icons";

export default function UpsellPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-primary text-white pt-24 pb-12">
      <div className="container-max px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* Headline */}
          <span className="badge-accent inline-block mb-4">⏰ OFERTA EXCLUSIVA</span>
          <h1 className="text-4xl font-bold mb-6">Espera! Temos Algo Especial Para Você</h1>
          <p className="text-xl text-white/80 mb-8">
            Mentoria direcionada para acelerar seus resultados 3x mais rápido
          </p>

          {/* Countdown */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-8 mb-8">
            <CountdownTimer durationHours={24} label="Oferta disponível por:" />
          </div>

          {/* Offer Details */}
          <div className="bg-white/5 border border-white/20 rounded-lg p-8 mb-8 text-left">
            <h2 className="text-2xl font-bold mb-2">{upsellOffer.titulo}</h2>
            <p className="text-white/80 mb-6">{upsellOffer.descricao}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {upsellOffer.beneficios.map((beneficio, i) => (
                <div key={i} className="flex gap-3">
                  <CheckIcon size={20} className="text-accent-500 flex-shrink-0" />
                  <span className="text-sm">{beneficio}</span>
                </div>
              ))}
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-3xl font-bold mb-1">R${upsellOffer.preco}</p>
              <p className="text-white/70 text-sm">{upsellOffer.parcelamento}</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={() => router.push("/obrigado")}
              className="w-full bg-accent-500 text-gray-900 font-bold py-4 rounded-full hover:bg-accent-600 transition-colors"
            >
              {upsellOffer.ctaLabel}
            </button>

            <button
              onClick={() => router.push("/downsell")}
              className="w-full border-2 border-white text-white font-bold py-4 rounded-full hover:bg-white/10 transition-colors"
            >
              Não, obrigado
            </button>
          </div>

          {/* Trust Signals */}
          <p className="text-sm text-white/70">
            ✓ 30 dias de garantia • ✓ Resultados comprovados • ✓ Suporte direto
          </p>
        </div>
      </div>
    </div>
  );
}
