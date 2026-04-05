import Link from "next/link";
import { CheckIcon, MailIcon } from "@/components/Icons";

export default function ObrigadoPage() {
  return (
    <div className="min-h-screen bg-gradient-primary text-white pt-24 pb-12 flex items-center">
      <div className="container-max px-4 w-full">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckIcon size={40} className="text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">Parabéns!</h1>
          <p className="text-xl text-white/80 mb-8">
            Você agora é parte da comunidade AceleraçãoDigital
          </p>

          {/* Next Steps */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Próximos Passos</h2>

            <div className="space-y-4 text-left mb-6">
              {[
                "Verifique seu email para instruções de acesso",
                "Faça login na plataforma com suas credenciais",
                "Assista ao módulo de introdução",
                "Junte-se à comunidade no WhatsApp",
              ].map((step, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center flex-shrink-0 font-bold">
                    {index + 1}
                  </div>
                  <p>{step}</p>
                </div>
              ))}
            </div>

            <p className="flex items-center justify-center gap-2 text-accent-500">
              <MailIcon size={20} />
              Confira seu email agora
            </p>
          </div>

          {/* CTA */}
          <Link
            href="/login"
            className="inline-block bg-accent-500 text-gray-900 font-bold px-10 py-4 rounded-full hover:bg-accent-600 transition-colors mb-6"
          >
            Acessar Minha Conta
          </Link>

          {/* Support Info */}
          <div className="bg-white/5 border border-white/20 rounded-lg p-6">
            <p className="text-sm text-white/80 mb-3">Dúvidas ou problemas?</p>
            <p className="text-white/70 text-sm">
              Entre em contato conosco em <strong>suporte@aceleracaodigital.com</strong> ou
              responda ao email de boas-vindas
            </p>
          </div>

          {/* Celebration Message */}
          <p className="mt-12 text-white/70 text-sm">
            🎉 Bem-vindo! Seus 90 dias de transformação começam agora!
          </p>
        </div>
      </div>
    </div>
  );
}
