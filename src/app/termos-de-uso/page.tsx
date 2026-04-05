import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="container-max px-4">
        <Link href="/" className="text-primary-600 hover:text-primary-700 mb-8 inline-block">
          ← Voltar
        </Link>

        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Termos de Uso</h1>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">1. Aceitação dos Termos</h2>
              <p>
                Ao acessar e usar a plataforma AceleraçãoDigital, você concorda em estar vinculado
                por estes Termos de Uso. Se você não concorda com qualquer parte destes termos,
                você não pode usar nossa plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">2. Licença de Uso</h2>
              <p>
                Concedemos a você uma licença pessoal, não transferível, não exclusiva e
                revogável para usar a plataforma AceleraçãoDigital para fins pessoais ou
                comerciais, em conformidade com estes termos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">3. Restrições</h2>
              <p>
                Você não pode reproduzir, duplicar, copiar, vender, revender ou explorar qualquer
                parte da plataforma ou seu conteúdo sem autorização expressa. Você também não
                pode compartilhar sua conta com terceiros ou usar a plataforma para fins ilegais.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">4. Propriedade Intelectual</h2>
              <p>
                Todo conteúdo, recursos e funcionalidade da plataforma são propriedade da
                AceleraçãoDigital, seus fornecedores ou licenciadores. Todos os direitos são
                reservados.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">5. Garantia de Dinheiro de Volta</h2>
              <p>
                Oferecemos uma garantia de reembolso de 30 dias. Se você não estiver satisfeito
                com sua compra, contate-nos para um reembolso completo.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">6. Limitação de Responsabilidade</h2>
              <p>
                A AceleraçãoDigital não será responsável por danos indiretos, acidentais ou
                consequentes decorrentes do uso ou incapacidade de usar a plataforma ou conteúdo.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">7. Contato</h2>
              <p>
                Para perguntas sobre estes Termos de Uso, entre em contato conosco em
                suporte@aceleracaodigital.com.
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
