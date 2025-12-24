import NewsList from "@/components/news/NewsList"
import { Metadata }  from "next";
export const metadata: Metadata = {
  title: "Latest News - Stay Updated with Current Events",
  description: "Get the latest news and updates from around the world. Stay informed with breaking news, in-depth articles, and expert analysis on current events.",
}
const page = async () => {

  return (
    <div> 
      <div className="">  
         <NewsList />
      </div>
    </div>
  )
}

export default page
