import { useEffect, useState } from 'react';
import TopBar from '../components/TopBar';
import BottomNav from '../components/BottomNav';

const CATEGORIES = [
  {
    key: 'vets',
    icon: 'medical_services',
    label: 'Vets',
    query: 'nwr["amenity"="veterinary"](area.searchArea);',
  },
  {
    key: 'groomers',
    icon: 'content_cut',
    label: 'Groomers',
    query: 'nwr["shop"="pet_grooming"](area.searchArea);nwr["amenity"="animal_grooming"](area.searchArea);',
  },
  {
    key: 'parks',
    icon: 'park',
    label: 'Parks',
    query: 'nwr["leisure"="dog_park"](area.searchArea);nwr["leisure"="park"](area.searchArea);',
  },
  {
    key: 'training',
    icon: 'exercise',
    label: 'Training',
    query: 'nwr["amenity"="dog_school"](area.searchArea);nwr["training"="dog"](area.searchArea);nwr["pet"="training"](area.searchArea);',
  },
  {
    key: 'hotels',
    icon: 'hotel',
    label: 'Hotels',
    query: 'nwr["tourism"="hotel"](area.searchArea);nwr["tourism"="guest_house"](area.searchArea);nwr["tourism"="hostel"](area.searchArea);',
  },
];

const FEATURED = [
  {
    name: 'Elite K9 Academy',
    sub: 'Training',
    rating: 4.9,
    dist: '2.4 miles away',
    icon: 'exercise',
    large: true,
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: "Paws & Bubbles",
    sub: 'Grooming & Spa',
    rating: 4.8,
    icon: 'content_cut',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Pawlytics Wellness',
    sub: '24/7 Vet Care',
    rating: 5.0,
    icon: 'medical_services',
    image: 'https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=800&q=80',
  },
];

const TIPS = [
  { category: 'Nutrition', time: '5 min read', title: 'The Gut-Brain Connection in Pups', icon: 'psychology' },
  { category: 'Health', time: '3 min read', title: "Optimizing Your Dog's Sleep Cycle", icon: 'bedtime' },
  { category: 'Training', time: '8 min read', title: 'Positive Reinforcement for Senior Dogs', icon: 'auto_awesome' },
];

const OVERPASS_ENDPOINT = 'https://overpass-api.de/api/interpreter';
const BARCELONA_CENTER = { lat: 41.3874, lon: 2.1686 };

type Place = {
  id: number;
  type: 'node' | 'way' | 'relation';
  name: string;
  address: string;
  phone?: string;
  website?: string;
  hours?: string;
  lat?: number;
  lon?: number;
  distanceKm?: number;
};

const getDistanceKm = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export default function ExplorePage() {
  const hero = FEATURED.find((item) => item.large) ?? FEATURED[0];
  const featuredSmall = FEATURED.filter((item) => !item.large);
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].key);
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const activeConfig = CATEGORIES.find((c) => c.key === activeCategory) ?? CATEGORIES[0];

  useEffect(() => {
    const fetchPlaces = async () => {
      setLoading(true);
      setError('');
      try {
        const query = `[out:json][timeout:25];
          area["name"="Barcelona"]["boundary"="administrative"]["admin_level"="8"]->.searchArea;
          (
            ${activeConfig.query}
          );
          out center 50;`;
        const response = await fetch(OVERPASS_ENDPOINT, {
          method: 'POST',
          body: query,
        });
        if (!response.ok) {
          throw new Error('Overpass request failed');
        }
        const data = await response.json();
        const results: Place[] = (data.elements || [])
          .map((el: { id: number; type: 'node' | 'way' | 'relation'; tags?: Record<string, string>; lat?: number; lon?: number; center?: { lat: number; lon: number } }) => {
            const tags = el.tags || {};
            const lat = el.lat ?? el.center?.lat;
            const lon = el.lon ?? el.center?.lon;
            const street = [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(' ');
            const locality = [tags['addr:city'], tags['addr:postcode']].filter(Boolean).join(' ');
            const address = tags['addr:full'] || [street, locality].filter(Boolean).join(', ') || 'Address not listed';
            const phone = tags.phone || tags['contact:phone'];
            const website = tags.website || tags['contact:website'];
            const hours = tags.opening_hours;
            const distanceKm = (lat != null && lon != null)
              ? getDistanceKm(BARCELONA_CENTER.lat, BARCELONA_CENTER.lon, lat, lon)
              : undefined;
            return {
              id: el.id,
              type: el.type,
              name: tags.name || tags.brand || 'Unnamed place',
              address,
              phone,
              website,
              hours,
              lat,
              lon,
              distanceKm,
            };
          })
          .filter((p) => p.name);
        setPlaces(results);
      } catch {
        setError('Could not load live places. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchPlaces();
  }, [activeConfig]);

  const formatDistance = (km?: number) => {
    if (km == null) return '—';
    return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`;
  };

  const osmLink = (place: Place) => {
    if (place.type && place.id) {
      return `https://www.openstreetmap.org/${place.type}/${place.id}`;
    }
    if (place.lat && place.lon) {
      return `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=18/${place.lat}/${place.lon}`;
    }
    return 'https://www.openstreetmap.org';
  };

  return (
    <div className="app-shell">
      <TopBar />

      <main className="page-content space-y-10">
        {/* Hero Search */}
        <section className="space-y-5">
          <div>
            <span className="section-label">Explore</span>
            <h1 className="text-[28px] leading-[36px] font-semibold text-primary mt-2">
              Discover premium care
            </h1>
            <p className="text-[15px] text-on-surface-variant mt-2">
              Curated services and insights, tailored to your companion.
            </p>
          </div>
          <div className="relative premium-card-soft p-2">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-outline">search</span>
            </div>
            <input
              className="w-full h-[52px] bg-transparent border-none pl-14 pr-6 focus:outline-none text-[16px] placeholder:text-outline/60"
              placeholder="Search pet-friendly spots…"
              type="text"
            />
          </div>
        </section>

        {/* Categories */}
        <section className="space-y-4">
          <h2 className="section-label">Categories</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                className="flex flex-col items-center gap-2 shrink-0 group"
                onClick={() => setActiveCategory(cat.key)}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 group-active:scale-95 ${cat.key === activeCategory ? 'bg-secondary/10' : 'bg-surface-container-high'}`}>
                  <span className="material-symbols-outlined text-primary" style={{ fontSize: '28px' }}>{cat.icon}</span>
                </div>
                <span className="text-[12px] font-medium text-on-surface">{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Live Places */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="section-label">{activeConfig.label} in Barcelona</h2>
              <p className="text-[14px] text-on-surface-variant mt-2">
                Live data from OpenStreetMap
              </p>
            </div>
            <span className="premium-pill text-[12px] font-semibold text-primary">
              {places.length} results
            </span>
          </div>

          {loading && (
            <div className="premium-card-soft p-5 text-[14px] text-on-surface-variant">
              Loading places…
            </div>
          )}
          {error && (
            <div className="premium-card-soft p-5 text-[14px] text-error">
              {error}
            </div>
          )}
          {!loading && !error && places.length === 0 && (
            <div className="premium-card-soft p-5 text-[14px] text-on-surface-variant">
              No places found for this category.
            </div>
          )}
          {!loading && !error && places.length > 0 && (
            <div className="space-y-3">
              {places.slice(0, 12).map((place) => (
                <div key={`${place.type}-${place.id}`} className="premium-card-soft p-5 hover-lift">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-[16px] font-semibold text-primary truncate">{place.name}</h3>
                      <p className="text-[13px] text-on-surface-variant mt-1">{place.address}</p>
                      <div className="flex flex-wrap gap-3 text-[12px] text-on-surface-variant mt-2">
                        {place.phone && <span>📞 {place.phone}</span>}
                        {place.hours && <span>⏰ {place.hours}</span>}
                        {place.distanceKm != null && <span>📍 {formatDistance(place.distanceKm)} from center</span>}
                      </div>
                      {place.website && (
                        <a
                          href={place.website}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary text-[12px] font-semibold inline-flex items-center gap-1 mt-2"
                        >
                          Visit website <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>open_in_new</span>
                        </a>
                      )}
                    </div>
                    <a
                      href={osmLink(place)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] font-semibold text-on-surface-variant"
                    >
                      Open map
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Featured Services */}
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="section-label">Featured Services</h2>
            <button className="text-primary text-[14px] font-semibold">View All</button>
          </div>

          {/* Large card */}
          <div className="relative rounded-[32px] overflow-hidden cursor-pointer bg-surface-container-high/80 border border-white/60 shadow-soft hover-lift group" style={{ aspectRatio: '4/3' }}>
            <img
              src={hero.image}
              alt={hero.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="glass-card absolute top-4 right-4 px-4 py-2 rounded-full flex items-center gap-2">
              <span className="material-symbols-outlined text-[#EBA700]" style={{ fontSize: '18px', fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="text-[12px] text-primary font-bold">{hero.rating.toFixed(1)}</span>
            </div>
            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-[22px] font-medium mb-1">{hero.name}</p>
              <p className="text-[15px] opacity-80 flex items-center gap-2">
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>location_on</span>
                {hero.dist}
              </p>
            </div>
          </div>

          {/* Small cards row */}
          <div className="grid grid-cols-2 gap-3">
            {featuredSmall.map((s) => (
              <div key={s.name} className="relative rounded-[28px] overflow-hidden cursor-pointer group bg-surface-container-high/80 border border-white/60 shadow-soft-sm hover-lift" style={{ height: '180px' }}>
                <img
                  src={s.image}
                  alt={s.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="glass-card absolute top-3 right-3 px-2.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[#EBA700]" style={{ fontSize: '14px', fontVariationSettings: "'FILL' 1" }}>star</span>
                  <span className="text-[12px] text-primary">{s.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-[15px] font-medium mb-0.5">{s.name}</p>
                  <p className="text-[12px] opacity-80">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Expert Tips */}
        <section className="space-y-4">
          <h2 className="section-label">Expert Tips</h2>
          <div className="space-y-4">
            {TIPS.map((tip) => (
              <article
                key={tip.title}
                className="premium-card-soft p-5 cursor-pointer group hover-lift"
              >
                <div className="flex gap-5 items-center">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 bg-surface-container-high flex items-center justify-center">
                    <span className="material-symbols-outlined text-outline-variant" style={{ fontSize: '32px' }}>{tip.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-medium text-on-secondary-container mb-1">{tip.category} · {tip.time}</p>
                    <h3 className="text-[17px] leading-6 font-medium text-primary group-hover:text-black transition-colors">{tip.title}</h3>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform shrink-0">chevron_right</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
