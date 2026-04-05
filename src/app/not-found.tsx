import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-primary text-white flex items-center justify-center pt-24 pb-12">
      <div className="text-center">
        <h1 className="text-8xl font-bold mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-4">Página Não Encontrada</h2>
        <p className="text-lg text-white/80 mb-8">
          Desculpe, a página que você está procurando não existe ou foi movida.
        </p>
        <Link href="/" className="inline-block bg-white text-primary-600 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors">
          Voltar para Início
        </Link>
      </div>
    </div>
  );
}
