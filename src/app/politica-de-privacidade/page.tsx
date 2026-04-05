import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        <Link href="/" className="text-primary-600 hover:text-primary-700 mb-8 inline-block">
          ← Voltar
        </Link>

        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Política de Privacidade</h1>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">1. Introdução</h2>
              <p>
                A AceleraçãoDigital ("nós", "nosso" ou "empresa") respeita a privacidade de
                nossos usuários ("usuário" ou "você"). Esta Política de Privacidade explica como
                coletamos, usamos, divulgamos e protegemos informações coletadas através de nossa
                plataforma online.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                2. Informações Que Coletamos
              </h2>
              <p>
                Coletamos informações que você nos fornece diretamente, como nome, endereço de
                email, informações de pagamento e perfil do usuário. Também coletamos informações
                sobre como você interage com nossa plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                3. Como Usamos Suas Informações
              </h2>
              <p>
                Usamos as informações coletadas para fornecer, melhorar e personalizar nossos
                serviços, processar transações, comunicar-nos com você e cumprir obrigações legais.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                4. Segurança Das Informações
              </h2>
              <p>
                Implementamos medidas de segurança apropriadas para proteger suas informações
                pessoais contra acesso não autorizado, alteração ou divulgação.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">5. Seus Direitos</h2>
              <p>
                Você tem o direito de acessar, corrigir ou deletar suas informações pessoais. Para
                exercer esses direitos, entre em contato conosco em suporte@aceleracaodigital.com.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">6. Contato</h2>
              <p>
                Se você tiver dúvidas sobre esta Política de Privacidade, entre em contato conosco
                em suporte@aceleracaodigital.com.
              </p>
            </section>
          </div>

          <p className="text-sm text-gray-500 mt-12 pt-8 border-t border-gray-200">
            Última atualização: Abril de 2026
          </p>
        </div>
      </div>
    </div>
  );
}
