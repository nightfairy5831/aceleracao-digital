import Link from "next/link";
import {
  InstagramIcon,
  YoutubeIcon,
  WhatsappIcon,
  MailIcon,
} from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-12 md:py-16">
      <div className="container-max px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="font-bold text-white">AceleraçãoDigital</span>
            </div>
            <p className="text-sm text-gray-400">
              Transforme seu negócio digital em 90 dias com estratégias comprovadas de marketing.
            </p>
            <div className="flex gap-4 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-500 transition-colors"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-500 transition-colors"
              >
                <YoutubeIcon size={20} />
              </a>
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-500 transition-colors"
              >
                <WhatsappIcon size={20} />
              </a>
              <a
                href="mailto:contato@aceleracaodigital.com"
                className="hover:text-accent-500 transition-colors"
              >
                <MailIcon size={20} />
              </a>
            </div>
          </div>

          {/* Curso Column */}
          <div>
            <h4 className="font-semibold text-white mb-4">Curso</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent-500 transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-accent-500 transition-colors">
                  Inscrição
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-accent-500 transition-colors">
                  Sobre o Instructor
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-accent-500 transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa Column */}
          <div>
            <h4 className="font-semibold text-white mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/politica-de-privacidade"
                  className="hover:text-accent-500 transition-colors"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/termos-de-uso"
                  className="hover:text-accent-500 transition-colors"
                >
                  Termos de Uso
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-accent-500 transition-colors">
                  Entre em Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Suporte Column */}
          <div>
            <h4 className="font-semibold text-white mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-accent-500 transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-500 transition-colors">
                  Comunidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-500 transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent-500 transition-colors">
                  Feedback
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {currentYear} AceleraçãoDigital. Todos os direitos reservados.</p>
          <p>Feito com 💜 para empreendedores digitais</p>
        </div>
      </div>
    </footer>
  );
}
