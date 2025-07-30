// FILE: app/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-primary text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">Tardivo Zanetti</h3>
            <p className="mt-2 text-sm">Engenharia de Alta Performance</p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Links</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/sobre" className="hover:text-white">Sobre</Link></li>
              <li><Link href="/servicos" className="hover:text-white">Serviços</Link></li>
              <li><Link href="/projetos" className="hover:text-white">Projetos</Link></li>
              <li><Link href="/contato" className="hover:text-white">Contato</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white">Contato</h4>
            <ul className="mt-4 space-y-2">
              <li>Email: contato@tardivozanetti.com.br</li>
              <li>Telefone: (11) 99999-9999</li>
              <li>LinkedIn</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm">
          <p>© 2025 Tardivo Zanetti. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
