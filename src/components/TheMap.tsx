import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { useScrollReveal } from '../hooks/useScrollReveal'

const destinations = [
  { label: 'Kyoto',        subLabel: 'Japan',        lat: 35.0116,  lng: 135.7681 },
  { label: 'Lisbon',       subLabel: 'Portugal',     lat: 38.7169,  lng: -9.1399  },
  { label: 'Marrakech',    subLabel: 'Morocco',      lat: 31.6295,  lng: -7.9811  },
  { label: 'Oaxaca',       subLabel: 'Mexico',       lat: 17.0732,  lng: -96.7266 },
  { label: 'Tbilisi',      subLabel: 'Georgia',      lat: 41.6938,  lng: 44.8015  },
  { label: 'Zanzibar',     subLabel: 'Tanzania',     lat: -6.1659,  lng: 39.2026  },
  { label: 'Medellín',     subLabel: 'Colombia',     lat: 6.2442,   lng: -75.5812 },
  { label: 'Chiang Mai',   subLabel: 'Thailand',     lat: 18.7883,  lng: 98.9853  },
  { label: 'Dubrovnik',    subLabel: 'Croatia',      lat: 42.6507,  lng: 18.0944  },
  { label: 'Cappadocia',   subLabel: 'Turkey',       lat: 38.6431,  lng: 34.8289  },
  { label: 'Havana',       subLabel: 'Cuba',         lat: 23.1136,  lng: -82.3666 },
  { label: 'Luang Prabang',subLabel: 'Laos',         lat: 19.8845,  lng: 102.1348 },
  { label: 'Essaouira',    subLabel: 'Morocco',      lat: 31.5085,  lng: -9.7595  },
  { label: 'Valletta',     subLabel: 'Malta',        lat: 35.8997,  lng: 14.5147  },
  { label: 'Cartagena',    subLabel: 'Colombia',     lat: 10.3910,  lng: -75.4794 },
  { label: 'Hoi An',       subLabel: 'Vietnam',      lat: 15.8801,  lng: 108.3380 },
  { label: 'Kotor',        subLabel: 'Montenegro',   lat: 42.4247,  lng: 18.7712  },
  { label: 'Flores',       subLabel: 'Indonesia',    lat: -8.6573,  lng: 121.0794 },
  { label: 'Porto',        subLabel: 'Portugal',     lat: 41.1579,  lng: -8.6291  },
  { label: 'Nairobi',      subLabel: 'Kenya',        lat: -1.2921,  lng: 36.8219  },
]

// Custom branded pin icon
const pinIcon = L.divIcon({
  className: '',
  html: `<div class="map-pin">
    <div class="map-pin-ring"></div>
    <div class="map-pin-ring map-pin-ring--delay"></div>
    <div class="map-pin-dot"></div>
  </div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
  popupAnchor: [0, -18],
})

export function TheMap() {
  const headRef  = useScrollReveal<HTMLDivElement>()
  const mapRef   = useScrollReveal<HTMLDivElement>(0.1)
  const captionRef = useScrollReveal<HTMLParagraphElement>(0.1)

  return (
    <section
      id="map"
      className="bg-brand-muted"
      style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div ref={headRef} className="reveal text-center mb-12">
          <p
            className="font-sans text-brand-rust text-xs tracking-widest uppercase mb-4"
            style={{ letterSpacing: '0.25em' }}
          >
            The Map
          </p>
          <h2
            className="font-serif text-brand-text font-light"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Where We've Slowed Down
          </h2>
        </div>

        {/* Real interactive map */}
        <div
          ref={mapRef}
          className="reveal reveal-delay-1 map-frame mx-auto"
          style={{ maxWidth: '900px' }}
        >
          <div className="w-full overflow-hidden" style={{ height: '480px' }}>
            <MapContainer
              center={[25, 15]}
              zoom={2}
              minZoom={2}
              maxBounds={[[-85, -180], [85, 180]]}
              maxBoundsViscosity={1.0}
              scrollWheelZoom={true}
              zoomControl={false}
              style={{ width: '100%', height: '100%' }}
              attributionControl={true}
            >
              {/* CartoDB Dark Matter — elegant dark tile layer */}
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                subdomains="abcd"
                maxZoom={19}
              />
              {destinations.map((d) => (
                <Marker key={d.label} position={[d.lat, d.lng]} icon={pinIcon}>
                  <Popup className="map-popup">
                    <p className="map-popup-city">{d.label}</p>
                    <p className="map-popup-country">{d.subLabel}</p>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Caption */}
        <p
          ref={captionRef}
          className="reveal reveal-delay-2 text-center font-serif italic text-brand-warm opacity-50 mt-6 text-sm"
        >
          Everywhere we've slowed down.
        </p>
      </div>
    </section>
  )
}
