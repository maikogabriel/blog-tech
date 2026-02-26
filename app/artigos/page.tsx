import Link from "next/link";
import { getArtigos } from "@/lib/artigos";

export const dynamic = "force-static";

export default async function ArtigosPage() {
  const artigos = getArtigos();

  return (
    <>
      <h1 className="page-title">Artigos</h1>

      <section className="grid">
        {artigos.map((artigo) => (
          <article key={artigo.id} className="card">
            <h2>{artigo.titulo}</h2>
            <p className="description">{artigo.descricao}</p>

            <Link href={`/artigos/${artigo.slug}`} className="read-more">
              Ler artigo →
            </Link>
          </article>
        ))}
      </section>
    </>
  );
}