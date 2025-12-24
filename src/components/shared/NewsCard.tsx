import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { NewsCardProps } from "@/types/news";

const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  if (!article)
    return (
      <div>
        <h2 className="text-black">!Not Found News</h2>
      </div>
    );

    const imgCollection = article.imageUrl || article.image_url;
  const imageSrc =
    imgCollection && imgCollection.trim() !== ""
      ? imgCollection
      : "https://images.unsplash.com/photo-1765954296215-6c3aadec42aa?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  return article && article.title ? (
    <Suspense fallback={<div className="text-2xl text-black">Loading...</div>}>
      <Card className="w-full max-w-sm py-0">
        <CardHeader className="p-0">
          <Link href={`/news/${article.article_id || article._id}`}>
            <Image
              className="rounded-t-xl"
              src={imageSrc}
              alt="News Image"
              width={400}
              height={100}
              loading="eager"
            />
          </Link>
        </CardHeader>
        <CardContent>
          <CardTitle className="text-xl">
            {article.title.substring(0, 75)}...
          </CardTitle>
          <CardDescription>
            {article.description?.substring(0, 125)}...
          </CardDescription>
          <p className="text-sm text-gray-400 mt-3">
            Published:{" "}
            {article.pubDate || article.published_at
              ? new Date(article.pubDate || article.published_at).toLocaleDateString("en-US", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })
              : "N/A"}
          </p>          
        </CardContent>
        <CardFooter className="pb-4">
          <Link href={`/news/${article.article_id || article._id}`}>
            <Button className="cursor-pointer">Read More</Button>
          </Link>
        </CardFooter>
      </Card>
    </Suspense>
  ) : null;
};

export default NewsCard;
