// FILE: app/components/Header.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-brand-primary text-white shadow-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/">
          <Image
            src="/logo.svg"
            alt="Tardivo Zanetti Logo"
            width={200}
            height={50}
            priority
          />
        </Link>
        <nav className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-gray-300 transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
          <Link href="/contato" className="rounded-md bg-brand-accent px-4 py-2 text-white font-semibold transition-transform hover:scale-105">
            Contato
          </Link>
        </nav>
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        {isMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-brand-primary md:hidden">
            <nav className="flex flex-col items-center space-y-6 py-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-2xl text-gray-300 transition-colors hover:text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contato"
                className="rounded-md bg-brand-accent px-6 py-3 text-2xl font-semibold text-white transition-transform hover:scale-105"
                onClick={() => setIsMenuOpen(false)}
              >
                Contato
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
