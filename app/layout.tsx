import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        {/* Header / Navbar */}
        <header className="header">
          <div className="container header-content">
            <h1 className="logo">TechBlog</h1>

            {/* Menu de navegação */}
            <nav>
            <ul className="nav">
            <li>
              <Link href="/">Início</Link>
            </li>
            <li>
              <Link href="/artigos">Artigos</Link>
            </li>
            <li>
              <Link href="/sobre">Sobre</Link>
            </li>
          </ul>
        </nav>
          </div>
        </header>

        {/* Conteúdo */}
        <main className="container main">
          {children}
        </main>

        {/* Rodapé */}
        <footer className="footer">
          <p>© 2026 • TechBlog • Tecnologia & Código</p>
        </footer>
      </body>
    </html>
  );
}