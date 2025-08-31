import { useEffect, useState } from 'react';
import { getData } from './services/getData';

function App() {
  const [countries, setCountries] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getData()
      .then((data) => setCountries(data))
      .catch((error) => console.error(error))
      .finally(() => setIsLoading(false));
  }, []);

  console.info('Countries:', countries);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Header */}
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
      {/* Content */}
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Country list */}
          <div className="lg:col-span-4 shadow-sm rounded-2xl">
            <h2 className="text-base">Countries</h2>
            <div className="pt-0">
              <hr className="mb-3" />
              <div className="h-[60vh] pr-3">
                {isLoading ? (
                  <p>Loading...</p>
                ) : (
                  <ul className="space-y-2">
                    {countries.map(({ iso, data: { iso_code, data } }) => (
                      <li key={iso}>
                        <div className="w-full text-left rounded-xl px-3 py-2 border transition shadow-sm">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{iso}</span>
                            <span className="text-xs text-slate-500">
                              {iso_code ? `(${iso_code})` : '(N/A)'}
                            </span>
                            <span className="ml-auto text-xs text-slate-600">
                              Pop: {data[data.length - 1].population}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
