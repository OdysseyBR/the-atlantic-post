import { NextRequest, NextResponse } from "next/server";
import { MOCK_ARTICLES, MOCK_AUTHORS, MOCK_CATEGORIES } from "@/lib/mock-data";
import type { SearchResult } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.toLowerCase() || "";
  const limit = parseInt(searchParams.get("limit") || "10");
  const type = searchParams.get("type"); // article | author | category | all

  if (!q || q.length < 2) {
    return NextResponse.json({ results: [], total: 0 });
  }

  const results: SearchResult[] = [];

  // Search articles
  if (!type || type === "article" || type === "all") {
    const articleResults = MOCK_ARTICLES
      .filter((a) =>
        a.status === "published" &&
        (
          a.title.toLowerCase().includes(q) ||
          a.excerpt?.toLowerCase().includes(q) ||
          a.category.name.toLowerCase().includes(q) ||
          a.author.name.toLowerCase().includes(q) ||
          a.tags.some((t) => t.name.toLowerCase().includes(q))
        )
      )
      .slice(0, limit)
      .map((a): SearchResult => ({
        id: a.id,
        title: a.title,
        excerpt: a.excerpt,
        slug: a.slug,
        coverImage: a.coverImage,
        category: { name: a.category.name, slug: a.category.slug },
        author: { name: a.author.name },
        publishedAt: a.publishedAt,
        type: "article",
      }));
    results.push(...articleResults);
  }

  // Search authors
  if ((!type || type === "author" || type === "all") && results.length < limit) {
    const authorResults = MOCK_AUTHORS
      .filter((a) => a.name.toLowerCase().includes(q))
      .slice(0, 2)
      .map((a): SearchResult => ({
        id: a.id,
        title: a.name,
        excerpt: a.bio,
        slug: a.slug,
        coverImage: a.avatar,
        category: { name: "Autor", slug: "autores" },
        author: { name: a.name },
        type: "author",
      }));
    results.push(...authorResults);
  }

  return NextResponse.json({
    results: results.slice(0, limit),
    total: results.length,
    query: q,
  });
}
