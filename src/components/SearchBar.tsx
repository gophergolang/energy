import { useState } from 'react';

interface Props {
  flyTo: (lat: number, lng: number, altitude?: number) => void;
}

async function geocode(query: string): Promise<{ lat: number; lng: number } | null> {
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`;
  const res = await fetch(url, { headers: { 'User-Agent': 'energy-globe/1.0' } });
  const data = await res.json() as Array<{ lat: string; lon: string }>;
  if (!data.length) return null;
  return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) };
}

export function SearchBar({ flyTo }: Props) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'notfound'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setStatus('loading');
    const result = await geocode(query.trim());
    if (result) {
      flyTo(result.lat, result.lng, 1.5);
      setStatus('idle');
    } else {
      setStatus('notfound');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 6 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Fly to any location…"
          disabled={status === 'loading'}
        />
        <button className="btn" type="submit" disabled={status === 'loading'} style={{ flexShrink: 0 }}>
          {status === 'loading' ? '…' : '↵'}
        </button>
      </form>
      {status === 'notfound' && (
        <div style={{ fontSize: '0.75rem', color: '#f50057', marginTop: 4 }}>
          Location not found
        </div>
      )}
    </div>
  );
}
