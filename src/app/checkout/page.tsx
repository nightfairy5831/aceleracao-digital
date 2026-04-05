"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/Icons";
import CountdownTimer from "@/components/CountdownTimer";
import { planos } from "@/data/mockData";

const ArrowLeftIconComponent = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

export default function CheckoutPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    cpf: "",
    cardNumber: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const plan = planos[1]; // "Aceleração Completa"

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Redirect to upsell
    router.push("/upsell");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeftIconComponent />
          Voltar
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="card">
              <h1 className="text-3xl font-bold mb-8">Checkout</h1>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Urgency */}
                <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                  <CountdownTimer durationHours={24} label="Oferta especial expira em:" />
                </div>

                {/* Personal Info */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                    placeholder="Seu nome completo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                    placeholder="seu.email@exemplo.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    CPF *
                  </label>
                  <input
                    type="text"
                    name="cpf"
                    value={formData.cpf}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                    placeholder="000.000.000-00"
                  />
                </div>

                {/* Payment */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Número do Cartão *
                  </label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                    placeholder="1234 5678 9012 3456"
                  />
                  <p className="text-xs text-gray-500 mt-2">Use qualquer número para teste</p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gradient-btn text-white font-bold py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Processando..." : "Confirmar Compra"}
                </button>

                {/* Security */}
                <p className="text-center text-xs text-gray-500">
                  ✓ Pagamento seguro • ✓ Seus dados protegidos • ✓ Sem compartilhamento
                </p>
              </form>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="card sticky top-24 bg-gradient-card">
              <h3 className="font-bold text-lg mb-6">Resumo do Pedido</h3>

              <div className="mb-6 pb-6 border-b border-gray-300">
                <h4 className="font-semibold text-gray-900 mb-2">{plan.nome}</h4>
                <p className="text-sm text-gray-600 mb-4">{plan.beneficios.length} benefícios inclusos</p>

                <ul className="space-y-2 text-sm">
                  {plan.beneficios.slice(0, 4).map((beneficio, i) => (
                    <li key={i} className="text-gray-700">
                      ✓ {beneficio}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span>Subtotal</span>
                  <span className="font-semibold">R${plan.preco}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span>Taxa (0%)</span>
                  <span className="font-semibold">R$0</span>
                </div>
                <div className="border-t border-gray-300 pt-4 flex justify-between">
                  <span className="font-bold">Total</span>
                  <span className="text-2xl font-bold gradient-text">R${plan.preco}</span>
                </div>
              </div>

              <p className="text-xs text-gray-600 text-center">
                Após a compra, você será redirecionado para uma oferta especial de mentoria (opcional).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
