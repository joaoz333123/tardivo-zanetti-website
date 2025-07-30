// FILE: app/components/Header.tsx
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/sobre", label: "Sobre" },
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  return (
    <header className="bg-[#0D2C4D] text-white shadow-md">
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
          <Link href="/contato" className="rounded-md bg-[#D97706] px-4 py-2 text-white font-semibold transition-transform hover:scale-105">
            Contato
          </Link>
        </nav>
        {/* TODO: Add mobile menu button here */}
      </div>
    </header>
  );
}
