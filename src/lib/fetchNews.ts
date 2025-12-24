const fetchNews = async (category: string, search: string)=> {
  try{
    const response = await fetch(
      // `https://newsapi.org/v2/top-headlines?category=${category}&q=${search}&language=en&apiKey=1ad356ce8ef646d9895a5e8d7dd8b386`, `https://newsdata.io/api/1/latest?apikey=pub_17d2cf01b47d41d18d5aa005ee9a8769&category=${category || 'politics'}&q=${search || 'news'}&language=en`
       `https://daily-news-api-next.vercel.app/api/news?${category ? `category=${category}&` : ""}${search ? `search=${search}` : ""}`,
      { cache: "no-store" }
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching news:", error);
    throw error;
  }
}
export { fetchNews };