// "use client";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ newsId: string }>;
}): Promise<Metadata> {
  const { newsId } = await params;

  const res = await fetch(
    `https://daily-news-api-next.vercel.app/api/news/${newsId}`,
    { cache: "no-store" }
  );

  const article = await res.json();

  if (!article) {
    return {
      title: "News not found",
      description: "This news article could not be found.",
    };
  }

  return {
    title: article.title,
    description:
      article.description?.slice(0, 160) ||
      article.snippet?.slice(0, 160) ||
      "Read latest news",

    openGraph: {
      title: article.title,
      description:
        article.description?.slice(0, 160) ||
        article.snippet?.slice(0, 160),
      images: article.imageUrl ? [article.imageUrl] : [],
      url: article.url,
      type: "article",
    },

    twitter: {
      card: "summary_large_image",
      title: article.title,
      description:
        article.description?.slice(0, 160) ||
        article.snippet?.slice(0, 160),
      images: article.imageUrl ? [article.imageUrl] : [],
    },
  };
}

export default async function NewsDetails({
  params,
}: {
  params: Promise<{ newsId: string }>;
}) {
  const { newsId } = await params;

  const res = await fetch(
    // `https://newsdata.io/api/1/latest?apikey=${process.env.NEXT_PUBLIC_NEWS_API_KEY}&q=${newsId}`,
    `https://daily-news-api-next.vercel.app/api/news/${newsId}`,
    { cache: "no-store" }
  );

  const article = await res.json();

  if (!article) {
    return <p className="p-6 text-center font-semibold">!News not found</p>;
  }

  return (
    <article className=" mx-auto px-4 md:px-3 md:py-4 space-y-4">
      <h1 className="text-3xl font-bold">{article.title}</h1>

      <div className="flex gap-3 text-sm text-muted-foreground">
        <span>{article.source}</span>
        <Separator orientation="vertical" className="h-4" />
        <span>
          {article.published_at
            ? new Date(article.published_at).toLocaleDateString("en-US", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })
            : "N/A"}
        </span>
      </div>

      <div className="flex gap-2 flex-wrap">
        {article.categories?.map((cat: string) => (
          <Badge key={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</Badge>
        ))}
      </div>

      {article.imageUrl && (
        <div className="relative h-[360px] rounded-xl overflow-hidden">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      <p className="leading-relaxed">{article.snippet}</p>

      <p className="leading-relaxed">{article.description}</p>

      {article.url && (
        <Link
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline"
        >
          Read original article →
        </Link>
      )}
    </article>
  );
}
