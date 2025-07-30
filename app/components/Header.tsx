import Image from 'next/image';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-[#0D2C4D] text-white">
      <div className="container mx-auto flex items-center justify-between p-4">
        <div className="flex items-center">
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="Tardivo Zanetti Logo"
              width={150}
              height={50}
              priority
            />
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/sobre" className="hover:text-gray-300">
            Sobre
          </Link>
          <Link href="/servicos" className="hover:text-gray-300">
            Serviços
          </Link>
          <Link href="/projetos" className="hover:text-gray-300">
            Projetos
          </Link>
          <Link href="/blog" className="hover:text-gray-300">
            Blog
          </Link>
          <Link
            href="/contato"
            className="bg-[#D97706] hover:bg-orange-500 text-white font-bold py-2 px-4 rounded"
          >
            Contato
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
