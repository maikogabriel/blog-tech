import Link from "next/link";

export default function HomePage() {
  return (
    <section>
      <h1 className="page-title">Bem-vindo ao TechBlog</h1>

      <p className="home-text">
        Um blog dedicado a tecnologia, desenvolvimento web e inovação.
        Aqui você encontra artigos sobre programação, frameworks modernos
        e tendências do mercado tech.
      </p>

      <Link href="/artigos" className="home-button">
        Ver artigos →
      </Link>
    </section>
  );
}