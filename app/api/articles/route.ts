import { NextRequest, NextResponse } from "next/server";
import { MOCK_ARTICLES } from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "12");
  const status = searchParams.get("status");
  const category = searchParams.get("category");
  const region = searchParams.get("region");
  const featured = searchParams.get("featured");
  const breaking = searchParams.get("breaking");

  let articles = [...MOCK_ARTICLES];

  if (status) articles = articles.filter((a) => a.status === status);
  if (category) articles = articles.filter((a) => a.category.slug === category);
  if (region) articles = articles.filter((a) => a.region?.slug === region);
  if (featured === "true") articles = articles.filter((a) => a.featured);
  if (breaking === "true") articles = articles.filter((a) => a.breaking);

  const total = articles.length;
  const totalPages = Math.ceil(total / limit);
  const start = (page - 1) * limit;
  const paginated = articles.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    data: paginated,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title) {
      return NextResponse.json(
        { success: false, message: "Título é obrigatório." },
        { status: 400 }
      );
    }

    // In production: save to database via Prisma
    return NextResponse.json(
      {
        success: true,
        message: "Notícia criada com sucesso.",
        data: { id: "new-id", ...body },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Erro interno do servidor." },
      { status: 500 }
    );
  }
}
