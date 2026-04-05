"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (email && password) {
      // Mock login
      sessionStorage.setItem("membro", "true");
      sessionStorage.setItem("userEmail", email);
      router.push("/membros");
    } else {
      setError("Por favor, preencha todos os campos");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-card flex items-center justify-center pt-24 pb-12">
      <div className="w-full max-w-md">
        <div className="card">
          {/* Logo */}
          <Link href="/" className="flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">
              A
            </div>
            <span className="gradient-text font-bold">AceleraçãoDigital</span>
          </Link>

          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">
            Bem-vindo de volta!
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Acesse sua conta para continuar aprendendo
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full gradient-btn font-bold py-3 disabled:opacity-50"
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </button>
          </form>

          {/* Demo Notice */}
          <div className="mt-6 bg-primary-50 border border-primary-200 rounded-lg p-4 text-sm text-primary-700">
            <strong>Demo:</strong> Use qualquer email e senha para entrar
          </div>

          {/* Footer */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Não é um membro ainda?{" "}
            <Link href="/checkout" className="text-primary-600 font-semibold hover:text-primary-700">
              Comece agora
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
