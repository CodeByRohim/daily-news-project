import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Search } from 'lucide-react'
import { SearchBarProps } from '@/types/news';

const SearchBar = ({ search, setSearch, totalResults }: SearchBarProps) => {

  return (
    <>
       <div className="mb-4 md:mb-0">
          <InputGroup>
            <InputGroupInput placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">{totalResults} results</InputGroupAddon>
          </InputGroup>
        </div>
    </>
  )
}

export default SearchBar
