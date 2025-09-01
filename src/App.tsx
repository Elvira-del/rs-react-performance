import { Suspense, useEffect, useState } from 'react';
import { getData } from './services/getData';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { BASE_COLUMNS } from './utils/constants';
import { Search } from './components/ui/Search/Search';
import type { Country } from './types/types';
import { useFilter } from './hooks/useFilter';

function App() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanding, setIsExpanding] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setIsLoading(true);
    getData()
      .then((data) => setCountries(data))
      .catch((error) => console.error(error))
      .finally(() => setIsLoading(false));
  }, []);

  const filteredData = useFilter(countries, search);

  console.info('Filtered countries:', filteredData);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-slate-900 text-white grid place-items-center shadow-sm">
              CO₂
            </div>
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight">
              CO₂ Explorer
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-4 shadow-sm rounded-2xl">
          <div className="pb-3 flex flex-col gap-2">
            <h2 className="text-base">Countries</h2>
            <Search value={search} onSearch={setSearch} />
          </div>
          <div className="pt-0">
            <hr className="mb-3" />
            <div className="h-[60vh] pr-3">
              {isLoading ? (
                <p>Loading...</p>
              ) : (
                <ul className="space-y-2">
                  {filteredData.map(({ iso, data: { iso_code, data } }) => (
                    <li key={iso}>
                      <div
                        className="w-full text-left rounded-xl px-3 py-2 border transition shadow-sm"
                        onClick={() => setIsExpanding(!isExpanding)}
                      >
                        <div className="flex items-center gap-2">
                          {isExpanding ? (
                            <ChevronDown className="h-4 w-4 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-slate-400" />
                          )}

                          <span className="font-medium">{iso}</span>
                          <span className="text-xs text-slate-500">
                            {iso_code ? `(${iso_code})` : '(N/A)'}
                          </span>
                          <span className="ml-auto text-xs text-slate-600">
                            Pop: {data[data.length - 1].population}
                          </span>
                        </div>
                        {isExpanding && (
                          <div className="lg:col-span-8 shadow-sm">
                            <h3 className="pb-3 text-base">Yearly data</h3>
                            <Suspense fallback={<p>Loading...</p>}>
                              <div className="rounded-xl border border-slate-200 overflow-hidden">
                                <div className="grid grid-cols-12 bg-slate-50 px-3 py-2 text-[13px] font-medium text-slate-700">
                                  {BASE_COLUMNS.map((column) => (
                                    <div
                                      key={column.key}
                                      className="col-span-3 truncate first:col-span-2"
                                    >
                                      {column.label}
                                    </div>
                                  ))}
                                </div>
                                <hr />
                                <div className="h-[60vh]">
                                  <ul className="divide-y divide-slate-200">
                                    {data.map((row, idx) => (
                                      <li
                                        key={idx}
                                        className="grid grid-cols-12 items-center px-3 py-2 text-sm"
                                      >
                                        {BASE_COLUMNS.map((column) => (
                                          <div
                                            key={column.key}
                                            className="col-span-3 truncate first:col-span-2 font-mono tabular-nums"
                                          >
                                            {row[column.key] || 'N/A'}
                                          </div>
                                        ))}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </Suspense>
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
