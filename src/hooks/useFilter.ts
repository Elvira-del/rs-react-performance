import { useEffect, useState } from 'react';
import type { Country } from '../types/types';

export function useFilter(countries: Country[], search: string) {
  const [filteredData, setFilteredData] = useState<Country[]>([]);

  useEffect(() => {
    const query = search.trim().toLowerCase();

    const filtered = search
      ? countries.filter((country) => country.iso.toLowerCase().includes(query))
      : countries;
    setFilteredData(filtered);
  }, [search, countries]);

  return filteredData;
}
