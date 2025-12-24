"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import bannerImg from "@/assets/images/banner.jpg";
// import { Skeleton } from "@/components/ui/skeleton";

const Banner = () => {
  // const [loaded, setLoaded] = React.useState(false);
  return (
    <div className="bg-slate-100">
      <div className="px-4 py-8 lg:px-8 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="">
          <Image
            className="rounded-sm"
            src={bannerImg}
            alt="Banner Image"
            priority
            loading="eager"
          />
        </div>

        {/* Banner Image */}
        {/* <div className="relative h-full w-full overflow-hidden rounded-lg">
          
          {!loaded && (
            <div className="absolute inset-0" />
          )}

          <Image
            src={bannerImg}
            alt="Banner Image"
            fill
            className={`object-cover transition-opacity duration-700 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoadingComplete={() => setLoaded(true)}
            priority
          />
        
    </div> */}
        <div className="space-y-8 flex flex-col">
          <h4 className="text-sm font-semibold mb-4">Technology</h4>
          <h2 className="text-2xl font-semibold mb-4">
            OpenAi is revolutionizing AI development
          </h2>
          <p className="text-sm">
            OpenAI monthly revenue hit US$300 million in August, up 1,700% since
            the beginning of 2023, and the company expects about $3.7 billion in
            annual sales this year, according to financial documents reviewed by
            The New York Times.
            <br /> <br />
            OpenAI estimates that its revenue will balloon to copy1.6 billion
            next year. OpenAI revenue in August more than tripled from a year
            earlier, according to the documents, and about 350 million people —
            up from around 100 million in March of this year — used its services
            each month as of June.
          </p>
          <Button className="">Read More</Button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
