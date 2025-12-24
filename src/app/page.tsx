import Banner from "@/components/shared/Banner";
import NewsCard from "@/components/shared/NewsCard";
import NewsLetter from "@/components/shared/NewsLetter";
import{ NewsAPIResponse, Article } from "@/types/news"
export default async function Home() {

  const data: NewsAPIResponse = await fetch(
    // `https://newsapi.org/v2/top-headlines?category=${categoryFetch.sources[0].category}&language=en&apiKey=1ad356ce8ef646d9895a5e8d7dd8b386`,
    `https://newsdata.io/api/1/latest?apikey=pub_17d2cf01b47d41d18d5aa005ee9a8769&q=india&language=en`,
    { next: { revalidate: 1500 } }
  ).then((res) => res.json());
  
  const news = data.articles || data.results;

  return (
    <div className="py-12">
      <Banner />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-12 px-4 md:px-0">
        <h2 className="col-span-full text-xl font-semibold">Latest News</h2>
        {news.slice(0,9).map((article: Article) => (
          <NewsCard key={article.url || article.article_id} article={article} />
        ))}
      </div>

        <NewsLetter/>
    </div>
  );
}
