export async function getData() {
  const url =
    'https://nyc3.digitaloceanspaces.com/owid-public/data/co2/owid-co2-data.json';
  const res = await fetch(url, { cache: 'force-cache' });
  if (!res.ok) {
    throw new Error(`Fetch failed: ${res.status}`);
  }
  const data = await res.json();
  return Object.entries(data).map(([iso, data]) => ({
    iso,
    data,
  }));
}
