import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface SearchBarProps {
  searchMode: 'title' | 'user';
  onSearchModeChange: (mode: 'title' | 'user') => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onSearch: () => void;
}

export const SearchBar = ({
  searchMode,
  onSearchModeChange,
  searchQuery,
  onSearchQueryChange,
  onSearch,
}: SearchBarProps) => {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="mb-4">
        <Select value={searchMode} onValueChange={onSearchModeChange as (value: string) => void}>
          <SelectTrigger className="w-[240px]">
            <SelectValue placeholder="Select search mode" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="title">Find Similar Books</SelectItem>
            <SelectItem value="user">Get Personalized Picks</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder={
              searchMode === 'title'
                ? 'Type to search books in real-time...'
                : 'Enter user ID (1-5)...'
            }
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSearch()}
            className="pl-10"
          />
        </div>
        <Button onClick={onSearch} className="bg-gradient-warm">
          Recommend
        </Button>
      </div>
      
      <p className="mt-2 text-sm text-muted-foreground">
        {searchMode === 'title'
          ? 'Real-time search with AI-powered recommendations from Google Books library'
          : 'Enter a user ID (1-5) to get personalized recommendations based on reading preferences'}
      </p>
    </div>
  );
};