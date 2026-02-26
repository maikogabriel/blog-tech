import artigos from "@/data/artigos.json";
import slugify from "slugify";

// Retorna todos os artigos com slug gerado
export function getArtigos() {
  return artigos.map((artigo) => ({
    ...artigo,
    slug: slugify(artigo.titulo, { lower: true })
  }));
}

// Retorna um artigo específico baseado no slug
export function getArtigoPorSlug(slug: string) {
  return getArtigos().find((artigo) => artigo.slug === slug);
}