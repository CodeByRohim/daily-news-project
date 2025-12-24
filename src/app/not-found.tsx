import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound({msg}: {msg?: string}) {
  return (
    <div className="flex flex-col items-center justify-center lg:min-w-4xl min-h-screen bg-gray-100 dark:bg-gray-800">
      <h1 className="text-6xl font-bold text-gray-800 dark:text-gray-200 mb-4">
        {" "}
        404
      </h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
       {msg || " Oops! The page you're looking for doesn't exist."}
      </p>
      <Link href="/">
        <Button>Go Back Home</Button>
      </Link>
    </div>
  );
}
