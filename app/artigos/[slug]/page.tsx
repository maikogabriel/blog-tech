import { getArtigoPorSlug } from "@/lib/artigos";

export const dynamic = "force-static";

export default async function ArtigoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Aguarda params corretamente
  const { slug } = await params;

  const artigo = getArtigoPorSlug(slug);

  if (!artigo) {
    return <h1>Artigo não encontrado</h1>;
  }

  return (
    <article className="post">
      <h1 className="post-title">{artigo.titulo}</h1>

      <p className="post-meta">
        {artigo.autor} • {artigo.data}
      </p>

      <div className="post-content">
        {artigo.conteudo.split("\n\n").map((paragrafo, index) => (
          <p key={index}>{paragrafo}</p>
        ))}
      </div>
    </article>
  );
}