// author: "Dominic Preston"
// import { to } from './../../.next/dev/static/chunks/c8fa2_next_dist_client_4dd9d2b1._';
// content: "<ul><li></li><li></li><li></li></ul>\r\nIt will also allow third-party payment processing and web purchases, though with new fees to compensate.\r\nIt will also allow third-party payment processing and w… [+3033 chars]"
// description: "Apple has announced the changes it's making to the iOS App Store in Japan in order to comply with recent legislation in the country. It will allow third-party app stores and payment processing options, though is introducing new commission fees for those trans…"
// publishedAt: "2025-12-18T1:5:17Z"
// source: 
// {id: 'the-verge', name: 'The Verge'}
// title: "Apple opens iOS to third-party app stores in Japan"
// url: "http://www.theverge.com/news/847149/apple-third-party-app-stores-payment-processing-ios-japan"
// urlToImage: "http://platform.theverge.com/wp-content/uploads/sites/2/2025/05/STK468_APPLE_ANTITRUST_CVIRGINIA_C.jpg?quality=90&strip=all&crop=0%2C10.732984293194%2C100%2C78.534031413613&w=1200"

interface NewsAPIResponse {
  status: string;
  totalResults: number;
  articles: Article[];
  results: Article[];
}
interface NewsApiCategory {
  status: string;
  totalResults: number;
  results: Category[];
}
 interface Category {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  language: string;
  country: string;
}
 interface Article {
  // source: {
  //   id: string | null;
  //   name: string;
  // };
  article_id?: string | null;
  _id?: string | null;
  author: string | null;
  title: string | null;
  description: string | null;
  url: string;
  imageUrl: string | null;
  published_at: string;
  content: string | null;
  category: string[] | null;
  source?: string | null;
  image_url?: string | null;
  pubDate?: Date | null;
  pubDateTZ?: Date | null;

}
interface NewsCardProps {
  article: Article;
}

interface CategoryFilterProps {
  category: string;
  setCategory: (category: string) => void;
}

interface SearchBarProps {
  search: string;
  totalResults: number;
  setSearch: (search: string) => void;
}
export type { NewsAPIResponse, NewsApiCategory, Article, Category, NewsCardProps, CategoryFilterProps, SearchBarProps, };