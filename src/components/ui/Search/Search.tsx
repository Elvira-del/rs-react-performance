import { SearchIcon } from 'lucide-react';

type SearchProps = {
  value: string;
  onSearch: (search: string) => void;
};

export const Search = ({ value, onSearch }: SearchProps) => {
  return (
    <label className="relative" htmlFor="name">
      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
      <input
        id="name"
        name="name"
        className="pl-9 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition placeholder:text-slate-400 text-sm"
        value={value}
        onChange={(e) => onSearch(e.target.value)}
        type="search"
        placeholder="Search..."
        aria-label="Search country"
      />
    </label>
  );
};
