"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, CloseIcon } from "./Icons";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isMemberArea = pathname?.startsWith("/membros") || pathname === "/login";

  const publicLinks = [
    { href: "/", label: "Início" },
    { href: "/#beneficios", label: "Benefícios" },
    { href: "/#curriculo", label: "Currículo" },
    { href: "/#depoimentos", label: "Depoimentos" },
    { href: "/#faq", label: "FAQ" },
  ];

  const memberLinks = [
    { href: "/membros", label: "Dashboard" },
    { href: "/membros/modulos", label: "Módulos" },
    { href: "/membros/materiais", label: "Materiais" },
    { href: "/membros/comunidade", label: "Comunidade" },
  ];

  const navLinks = isMemberArea ? memberLinks : publicLinks;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="container-max px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white">
            A
          </div>
          <span className="gradient-text">AceleraçãoDigital</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-primary-600"
                  : "text-gray-600 hover:text-primary-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button + Mobile Menu */}
        <div className="flex items-center gap-4">
          {!isMemberArea && (
            <Link href="/checkout" className="hidden md:block gradient-btn text-sm">
              Quero Começar
            </Link>
          )}
          {isMemberArea && (
            <button
              onClick={() => {
                sessionStorage.removeItem("membro");
                window.location.href = "/";
              }}
              className="hidden md:block gradient-btn-outline text-sm"
            >
              Sair
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <CloseIcon size={24} className="text-gray-800" />
            ) : (
              <MenuIcon size={24} className="text-gray-800" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-medium text-gray-600 hover:text-primary-600"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {!isMemberArea && (
            <Link href="/checkout" className="block gradient-btn text-center text-sm w-full">
              Quero Começar
            </Link>
          )}
          {isMemberArea && (
            <button
              onClick={() => {
                sessionStorage.removeItem("membro");
                window.location.href = "/";
              }}
              className="block gradient-btn-outline text-center text-sm w-full"
            >
              Sair
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
