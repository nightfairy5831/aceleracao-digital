import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AceleraçãoDigital - Do Zero ao Especialista em 90 Dias",
  description:
    "Transforme seu negócio digital com nossos cursos e mentoria especializada em marketing digital.",
  keywords: "marketing digital, funil de vendas, online, curso",
  metadataBase: new URL("https://aceleracaodigital.com"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://aceleracaodigital.com",
    siteName: "AceleraçãoDigital",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} h-full`}>
      <body className="font-poppins min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
