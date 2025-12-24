"use client";
import React from "react";
import { Article } from "@/types/news";
import { useState, useEffect } from "react";
import { fetchNews } from "@/lib/fetchNews";
import NewsCard from "../shared/NewsCard";
import SearchBar from "../shared/SearchBar";
import CategoryFilter from "../shared/CategoryFilter";
import NotFound from "@/app/not-found";

const NewsList = () => {
  const [newsItems, setNewsItems] = useState<Article[]>([]);
  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [totalResults, setTotalResults] = useState<number>(0);

  useEffect(() => {
    const getNews = async () => {
      const data = await fetchNews(category, search);
      setNewsItems(data || []);
      setTotalResults(data.length || 0);
    };
    getNews();
  }, [category, search]);
      // console.log("News Items:", newsItems);

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between mb-4">
        <SearchBar
          search={search}
          setSearch={setSearch}
          totalResults={totalResults || 0}
        />
        <CategoryFilter category={category} setCategory={setCategory} />
      </div>
      <div>
        {newsItems?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:px-0">
            {newsItems.slice(0, 20).map((item: Article) => (
              <NewsCard key={item.article_id || item._id} article={item} />
            ))}
          </div>
        ) : (
          <div className="col-span-3">
            <NotFound msg={"No news items found."} />
          </div>
        )}
      </div>
    </>
  );
};

export default NewsList;
