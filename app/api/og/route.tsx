import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";
import { getArticleBySlug } from "@/lib/mock-data";
import { SITE_NAME } from "@/lib/constants";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  const article = slug ? getArticleBySlug(slug) : null;
  const title = article?.title || SITE_NAME;
  const category = article?.category?.name || "";
  const author = article?.author?.name || "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          backgroundColor: "#0F0F12",
          padding: "60px",
          position: "relative",
        }}
      >
        {/* Background image */}
        {article?.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.coverImage}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0.3,
            }}
          />
        )}

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)",
          }}
        />

        {/* Content */}
        <div style={{ position: "relative", zIndex: 10 }}>
          {category && (
            <div
              style={{
                backgroundColor: "#C41E3A",
                color: "white",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "6px 14px",
                display: "inline-block",
                marginBottom: "20px",
              }}
            >
              {category}
            </div>
          )}
          <div
            style={{
              fontSize: "52px",
              fontWeight: 700,
              color: "white",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "24px",
              maxWidth: "900px",
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              color: "rgba(255,255,255,0.6)",
              fontSize: "16px",
            }}
          >
            <span style={{ color: "white", fontWeight: 600 }}>The Atlantic Post</span>
            {author && (
              <>
                <span>·</span>
                <span>{author}</span>
              </>
            )}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
