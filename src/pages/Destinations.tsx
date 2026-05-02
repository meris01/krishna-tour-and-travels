import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Clock, ImageIcon, MapPin, MessageCircle, Navigation, X } from 'lucide-react';
import { useEffect, useState } from 'react';

type Place = {
  name: string;
  region: string;
  duration: string;
  query?: string;
};

type Category = {
  title: string;
  count: number;
  intro: string;
  places: Place[];
};

type CommonsPage = {
  title?: string;
  imageinfo?: Array<{
    thumburl?: string;
    url?: string;
  }>;
};

const imageCache = new Map<string, string[]>();

const categories: Category[] = [
  {
    title: 'Spiritual & Religious Places',
    count: 10,
    intro: 'Temple routes, Jain pilgrimage sites, Jyotirlinga visits, and peaceful spiritual journeys.',
    places: [
      { name: 'Somnath Temple', region: 'Somnath', duration: '2-3 days' },
      { name: 'Dwarkadhish Temple', region: 'Dwarka', duration: '2-4 days' },
      { name: 'Akshardham Temple', region: 'Gandhinagar', duration: '1 day' },
      { name: 'Palitana Temples', region: 'Bhavnagar District', duration: '1 day' },
      { name: 'Ambaji Temple', region: 'Banaskantha', duration: '2 days' },
      { name: 'Modhera Sun Temple', region: 'Mehsana District', duration: '1 day' },
      { name: 'Ranchhodrai Temple', region: 'Dakor', duration: '1 day' },
      { name: 'Nageshwar Jyotirlinga', region: 'Near Dwarka', duration: '2-4 days' },
      { name: 'Bhadreshwar Jain Temple', region: 'Kutch', duration: '2-3 days' },
      { name: 'Shamlaji Temple', region: 'Aravalli District', duration: '1 day' }
    ]
  },
  {
    title: 'Beaches & Coastal Spots',
    count: 5,
    intro: 'Relaxed coastal drives, beach stops, sunset views, and family-friendly seaside breaks.',
    places: [
      { name: 'Diu', region: 'Diu Island', duration: '2-3 days' },
      { name: 'Mandvi Beach', region: 'Kutch', duration: '2-3 days' },
      { name: 'Dwarka Beach', region: 'Dwarka', duration: '2-4 days' },
      { name: 'Tithal Beach', region: 'Valsad', duration: '1-2 days' },
      { name: 'Porbandar', region: 'Saurashtra Coast', duration: '1-2 days' }
    ]
  },
  {
    title: 'Nature & Wildlife',
    count: 10,
    intro: 'Forest drives, wildlife safari routes, hill stations, waterfalls, and birding spots.',
    places: [
      { name: 'Gir National Park', region: 'Sasan Gir', duration: '2-3 days' },
      { name: 'Rann of Kutch', region: 'Kutch', duration: '3-4 days' },
      { name: 'Saputara', region: 'Dang District', duration: '2-3 days' },
      { name: 'Velavadar Blackbuck National Park', region: 'Bhavnagar District', duration: '1 day' },
      { name: 'Nal Sarovar Bird Sanctuary', region: 'Near Ahmedabad', duration: '1 day' },
      { name: 'Polo Forest', region: 'Sabarkantha', duration: '1-2 days' },
      { name: 'Zarwani Waterfall', region: 'Near Statue of Unity', duration: '1-2 days' },
      { name: 'Wilson Hills', region: 'Valsad District', duration: '1-2 days' },
      { name: 'Girmal Waterfall', region: 'Dang District', duration: '1-2 days' },
      { name: 'Jessore Sloth Bear Sanctuary', region: 'Banaskantha', duration: '1-2 days' }
    ]
  },
  {
    title: 'Historical & Heritage Places',
    count: 10,
    intro: 'UNESCO heritage sites, stepwells, forts, ancient cities, palaces, and old-city routes.',
    places: [
      { name: 'Rani ki Vav', region: 'Patan', duration: '1 day' },
      { name: 'Champaner-Pavagadh Archaeological Park', region: 'Panchmahal', duration: '1-2 days' },
      { name: 'Lothal', region: 'Ahmedabad District', duration: '1 day' },
      { name: 'Uparkot Fort', region: 'Junagadh', duration: '1-2 days' },
      { name: 'Dholavira', region: 'Kutch', duration: '2-3 days' },
      { name: 'Adalaj Stepwell', region: 'Near Ahmedabad', duration: '1 day' },
      { name: 'Ahmedabad Old City', region: 'Ahmedabad', duration: '1-2 days' },
      { name: 'Laxmi Vilas Palace', region: 'Vadodara', duration: '1 day' },
      { name: 'Jama Masjid', region: 'Ahmedabad', duration: '1 day', query: 'Jama Masjid Ahmedabad Gujarat' },
      { name: 'Kirti Mandir', region: 'Porbandar', duration: '1 day', query: 'Kirti Mandir Porbandar Gujarat' }
    ]
  },
  {
    title: 'Cities & Cultural Hubs',
    count: 5,
    intro: 'Airport runs, shopping trips, business visits, family functions, and local sightseeing.',
    places: [
      { name: 'Ahmedabad', region: 'Central Gujarat', duration: '1-2 days' },
      { name: 'Vadodara', region: 'Central Gujarat', duration: '1 day' },
      { name: 'Rajkot', region: 'Saurashtra', duration: '1-2 days' },
      { name: 'Bhuj', region: 'Kutch', duration: '2-3 days' },
      { name: 'Surat', region: 'South Gujarat', duration: '1-2 days' }
    ]
  },
  {
    title: 'Unique & Offbeat Experiences',
    count: 9,
    intro: 'Signature Gujarat experiences, palaces, desert routes, marine parks, and lesser-known nature spots.',
    places: [
      { name: 'Statue of Unity', region: 'Kevadia', duration: '1-2 days' },
      { name: 'Rann Utsav', region: 'Kutch', duration: '3-4 days' },
      { name: 'Little Rann of Kutch', region: 'Kutch', duration: '2-3 days' },
      { name: 'Marine National Park', region: 'Gulf of Kutch', duration: '2-3 days' },
      { name: 'Vijay Vilas Palace', region: 'Mandvi', duration: '2-3 days' },
      { name: 'Aina Mahal', region: 'Bhuj', duration: '2-3 days' },
      { name: 'Kalo Dungar', region: 'Kutch', duration: '3-4 days' },
      { name: 'Hingolgadh Nature Education Sanctuary', region: 'Jasdan', duration: '1 day' },
      { name: 'Indroda Nature Park', region: 'Gandhinagar', duration: '1 day' },
      { name: 'Dandi Beach', region: 'Navsari', duration: '1-2 days' }
    ]
  }
];

function buildSearchTerm(place: Place) {
  return `${place.query || place.name} ${place.region} Gujarat`;
}

function isUsableImage(url: string) {
  const cleanUrl = url.toLowerCase();
  return !cleanUrl.includes('.svg') && !cleanUrl.includes('.gif') && !cleanUrl.includes('map');
}

async function fetchCommonsImages(place: Place) {
  const search = encodeURIComponent(buildSearchTerm(place));
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${search}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=700&format=json&origin=*`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Unable to load destination images');
  }

  const data = await response.json() as { query?: { pages?: Record<string, CommonsPage> } };
  const pages = Object.values(data.query?.pages || {});
  return pages
    .map((page) => page.imageinfo?.[0]?.thumburl || page.imageinfo?.[0]?.url)
    .filter((url): url is string => Boolean(url) && isUsableImage(url))
    .slice(0, 4);
}

type LightboxImage = {
  images: string[];
  index: number;
  placeName: string;
};

function PlaceGallery({ place, onOpen }: { place: Place; onOpen: (gallery: LightboxImage) => void }) {
  const cacheKey = buildSearchTerm(place);
  const [images, setImages] = useState<string[]>(() => imageCache.get(cacheKey) || []);
  const [loaded, setLoaded] = useState(() => imageCache.has(cacheKey));

  useEffect(() => {
    let active = true;
    if (imageCache.has(cacheKey)) {
      setImages(imageCache.get(cacheKey) || []);
      setLoaded(true);
      return;
    }

    fetchCommonsImages(place)
      .then((nextImages) => {
        if (!active) return;
        imageCache.set(cacheKey, nextImages);
        setImages(nextImages);
        setLoaded(true);
      })
      .catch(() => {
        if (!active) return;
        imageCache.set(cacheKey, []);
        setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [cacheKey, place]);

  const visibleImages = images.slice(0, 4);

  if (!loaded) {
    return (
      <div className="grid grid-cols-2 gap-1 aspect-[4/3] bg-brand-light">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="bg-gray-200 animate-pulse" />
        ))}
      </div>
    );
  }

  if (visibleImages.length === 0) {
    return (
      <div className="aspect-[4/3] bg-brand-light flex flex-col items-center justify-center text-gray-400 gap-2">
        <ImageIcon className="w-8 h-8" />
        <span className="text-sm font-medium">Images loading soon</span>
      </div>
    );
  }

  return (
    <div className={`grid gap-1 aspect-[4/3] bg-brand-light ${visibleImages.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
      {visibleImages.map((image, index) => (
        <button
          key={`${image}-${index}`}
          type="button"
          onClick={() => onOpen({ images: visibleImages, index, placeName: place.name })}
          className={`relative overflow-hidden bg-brand-light focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-inset ${visibleImages.length === 3 && index === 0 ? 'row-span-2' : ''}`}
          aria-label={`Open ${place.name} image ${index + 1} full screen`}
        >
          <img
            src={image}
            alt={`${place.name} view ${index + 1}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-brand-dark/0 hover:bg-brand-dark/20 transition-colors" />
        </button>
      ))}
    </div>
  );
}

export default function Destinations() {
  const totalPlaces = categories.reduce((sum, category) => sum + category.places.length, 0);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);

  const activeImage = lightbox ? lightbox.images[lightbox.index] : '';

  useEffect(() => {
    if (!lightbox) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      }
      if (event.key === 'ArrowRight') {
        setLightbox((current) => current ? { ...current, index: (current.index + 1) % current.images.length } : current);
      }
      if (event.key === 'ArrowLeft') {
        setLightbox((current) => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : current);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightbox]);

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-brand-navy text-white px-6 py-12 md:px-10 md:py-16 mb-10">
          <div className="absolute inset-0 opacity-20">
            <img
              src="/images/car_image.jpeg"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/70" />
          <div className="relative grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-end">
            <div>
              <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">Destinations</span>
              <h1 className="text-4xl md:text-6xl font-serif leading-tight">
                Explore Gujarat with a local driver
              </h1>
            </div>
            <div>
              <p className="text-gray-200 text-lg leading-relaxed lg:pb-2">
                Browse {totalPlaces} popular Gujarat destinations across temples, beaches, wildlife, heritage, cities, and unique experiences. Click any photo to view it full-screen.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 max-w-xl">
                <div className="bg-white/10 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-serif text-brand-gold">{categories.length}</div>
                  <div className="text-xs uppercase tracking-widest text-gray-300">Categories</div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-serif text-brand-gold">{totalPlaces}</div>
                  <div className="text-xs uppercase tracking-widest text-gray-300">Places</div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4">
                  <div className="text-2xl font-serif text-brand-gold">24/7</div>
                  <div className="text-xs uppercase tracking-widest text-gray-300">Booking</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky top-20 z-30 bg-white/95 backdrop-blur border border-gray-100 rounded-2xl p-3 shadow-sm mb-16">
          <div className="flex gap-3 overflow-x-auto pb-1">
            {categories.map((category) => (
              <a
                key={category.title}
                href={`#${category.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                className="bg-brand-light text-brand-navy px-4 py-2 rounded-full text-sm font-semibold hover:bg-brand-navy hover:text-white transition-colors whitespace-nowrap"
              >
                {category.title} ({category.places.length})
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-20">
          {categories.map((category) => (
            <section key={category.title} id={category.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="scroll-mt-28">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div>
                  <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">{category.places.length} Places</span>
                  <h2 className="text-3xl md:text-4xl font-serif text-brand-navy">{category.title}</h2>
                </div>
                <p className="text-gray-600 leading-relaxed max-w-2xl">{category.intro}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.places.map((place, index) => (
                  <motion.article
                    key={place.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
                    className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
                  >
                    <PlaceGallery place={place} onOpen={setLightbox} />
                    <div className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-2xl font-serif text-brand-navy mb-2">{place.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
                            <span>{place.region}</span>
                          </div>
                        </div>
                        <div className="inline-flex items-center gap-2 bg-brand-light text-brand-navy px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap self-start">
                          <Clock className="w-4 h-4 text-brand-gold" />
                          {place.duration}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
                        <Navigation className="w-4 h-4 text-brand-gold shrink-0" />
                        <span>Private car travel from Bhavnagar and nearby Gujarat cities.</span>
                      </div>

                      <a
                        href={`https://wa.me/919723782049?text=${encodeURIComponent(`Hello, I want to plan a trip to ${place.name}.`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full bg-brand-navy text-white py-3 rounded-xl font-medium hover:bg-brand-dark transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Plan This Trip
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-brand-dark/95 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.placeName} image viewer`}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute inset-0 cursor-zoom-out"
            aria-label="Close image viewer"
          />

          <div className="relative z-10 w-full h-full flex flex-col">
            <div className="flex items-center justify-between gap-4 text-white mb-4">
              <div>
                <p className="text-sm uppercase tracking-widest text-brand-gold">Destination Photo</p>
                <h2 className="text-2xl md:text-3xl font-serif">{lightbox.placeName}</h2>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center"
                aria-label="Close image viewer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 flex items-center justify-center">
              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightbox((current) => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : current)}
                  className="absolute left-0 md:left-4 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center"
                  aria-label="Show previous image"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
              )}

              <img
                src={activeImage}
                alt={`${lightbox.placeName} full screen`}
                className="w-full h-full object-contain rounded-xl shadow-2xl"
              />

              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLightbox((current) => current ? { ...current, index: (current.index + 1) % current.images.length } : current)}
                  className="absolute right-0 md:right-4 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center"
                  aria-label="Show next image"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 mt-4">
              {lightbox.images.map((image, index) => (
                <button
                  key={`${image}-thumb`}
                  type="button"
                  onClick={() => setLightbox((current) => current ? { ...current, index } : current)}
                  className={`h-2.5 rounded-full transition-all ${index === lightbox.index ? 'w-8 bg-brand-gold' : 'w-2.5 bg-white/40 hover:bg-white/70'}`}
                  aria-label={`Show image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
