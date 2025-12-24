import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { CategoryFilterProps } from "@/types/news";

const CategoryFilter = ({ category, setCategory }: CategoryFilterProps) => {
  return (
    <>
      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger className="md:w-[280px] w-full">
          <SelectValue placeholder="Select a Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>All Categories</SelectLabel>
            {[
              "business",
              "entertainment",
              "environment",
              "food",
              "health",
              "politics",
              "science",
              "sports",
              "technology",
              "top",
              "world",
              "finance",
              "travel",
              "music",
              "fashion",
              "gaming",
              "education",
              "economy",
              "automotive",
              "art",
              "culture",
              "history",
              "media",
              "real estate",
            ].map((cat) => (
              <SelectItem key={cat} value={cat} className="italic text-[13px]">
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  );
};

export default CategoryFilter;
