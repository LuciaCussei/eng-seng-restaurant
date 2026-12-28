import { useCallback, useEffect, useRef, useState } from "react";
import { APIProvider, Map as GoogleMap, useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import { Crosshair, ExternalLink, MapPin } from "lucide-react";

export interface LivePlaceInfo {
  lat: number;
  lng: number;
  formattedAddress?: string;
  googleMapsURI?: string;
  rating?: number;
  userRatingCount?: number;
}

interface GoldenGoogleMapProps {
  venueName: string;
  floorLabel: string;
  fallbackCenter: { lat: number; lng: number };
  fallbackDirectionsUrl: string;
  onPlaceResolved?: (info: LivePlaceInfo) => void;
}

type MapTheme = "gold" | "mono";

/** Luxury dark-emerald & brushed metallic gold map styling (JSON raster style) */
const GOLDEN_MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#0c1310" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#080d0b" }, { weight: 3 }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#e8c456" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#f5d362" }],
  },
  {
    featureType: "administrative.neighborhood",
    elementType: "labels.text.fill",
    stylers: [{ color: "#c7a338" }],
  },
  {
    featureType: "administrative.land_parcel",
    elementType: "geometry.stroke",
    stylers: [{ color: "#3b341b" }],
  },
  {
    featureType: "poi",
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#b69535" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#112119" }],
  },
  {
    featureType: "poi.business",
    stylers: [{ visibility: "simplified" }],
  },
  {
    featureType: "landscape.man_made",
    elementType: "geometry.fill",
    stylers: [{ color: "#131c18" }],
  },
  {
    featureType: "landscape.man_made",
    elementType: "geometry.stroke",
    stylers: [{ color: "#4d3f16" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#3a3118" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1a170c" }],
  },
  {
    featureType: "road.local",
    elementType: "geometry",
    stylers: [{ color: "#4e411d" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry.fill",
    stylers: [{ color: "#a8811d" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry.stroke",
    stylers: [{ color: "#684e0e" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.fill",
    stylers: [{ color: "#e5b82e" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#8c6b12" }],
  },
  {
    featureType: "road.highway.controlled_access",
    elementType: "geometry.fill",
    stylers: [{ color: "#f5c928" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#f7de86" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#2b2514" }],
  },
  {
    featureType: "transit.station",
    elementType: "labels.text.fill",
    stylers: [{ color: "#e2bb44" }],
  },
  {
    featureType: "water",
    elementType: "geometry.fill",
    stylers: [{ color: "#050908" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#8f7529" }],
  },
];

/** High-contrast monochrome black & white architectural style toggle */
const MONO_MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#141414" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0b0b0b" }, { weight: 3 }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#e5e5e5" }] },
  {
    featureType: "poi",
    elementType: "labels.icon",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#1f1f1f" }],
  },
  {
    featureType: "road.local",
    elementType: "geometry",
    stylers: [{ color: "#323232" }],
  },
  {
    featureType: "road.arterial",
    elementType: "geometry.fill",
    stylers: [{ color: "#686868" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.fill",
    stylers: [{ color: "#bdbdbd" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#050505" }],
  },
];

/** Custom HTML overlay pin anchored at exact lat/lng using OverlayView (avoids legacy Marker) */
function GoldenEmblemOverlay({
  lat,
  lng,
  venueName,
  onClick,
}: {
  lat: number;
  lng: number;
  venueName: string;
  onClick: () => void;
}) {
  const map = useMap();
  const overlayRef = useRef<google.maps.OverlayView | null>(null);
  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  useEffect(() => {
    if (!map || typeof google === "undefined" || !google.maps) return;

    class EngSengPinOverlay extends google.maps.OverlayView {
      private div: HTMLDivElement | null = null;

      onAdd() {
        const div = document.createElement("div");
        div.style.position = "absolute";
        div.style.transform = "translate(-50%, -100%)";
        div.style.cursor = "pointer";
        div.style.zIndex = "20";
        div.setAttribute("role", "button");
        div.setAttribute("aria-label", venueName);
        div.tabIndex = 0;

        div.innerHTML = `
          <div style="display:flex;flex-direction:column;align-items:center;pointer-events:auto;">
            <div style="
              background:rgba(0,38,28,0.95);
              border:1.5px solid #f5c928;
              color:#f5c928;
              font-family:'Cinzel',Georgia,serif;
              font-size:11px;
              font-weight:700;
              letter-spacing:0.06em;
              padding:3px 10px;
              border-radius:9999px;
              white-space:nowrap;
              box-shadow:0 6px 18px rgba(0,0,0,0.65);
              margin-bottom:5px;
            ">ENG SENG</div>
            <div style="position:relative;display:flex;align-items:center;justify-content:center;width:44px;height:44px;">
              <span style="
                position:absolute;
                inset:-5px;
                border-radius:9999px;
                background:radial-gradient(circle, rgba(245,201,40,0.48) 0%, rgba(245,201,40,0) 70%);
              "></span>
              <div style="
                width:42px;
                height:42px;
                border-radius:9999px;
                background:#001a13;
                border:2px solid #f5c928;
                box-shadow:0 8px 22px rgba(0,0,0,0.75);
                display:flex;
                align-items:center;
                justify-content:center;
                overflow:hidden;
              ">
                <img
                  src="/assets/optimized/brand/eng-seng-logo.webp"
                  alt="Eng Seng Restaurant"
                  style="width:100%;height:100%;object-fit:cover;object-position:center;display:block;transform:scale(1.03);"
                />
              </div>
            </div>
            <div style="
              width:0;
              height:0;
              border-left:7px solid transparent;
              border-right:7px solid transparent;
              border-top:10px solid #f5c928;
              margin-top:-2px;
              filter:drop-shadow(0 3px 4px rgba(0,0,0,0.6));
            "></div>
          </div>
        `;

        const handleClick = (e: Event) => {
          e.stopPropagation();
          onClickRef.current();
        };
        div.addEventListener("click", handleClick);
        div.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClickRef.current();
          }
        });

        this.div = div;
        const panes = this.getPanes();
        panes?.overlayMouseTarget.appendChild(div);
      }

      draw() {
        if (!this.div) return;
        const projection = this.getProjection();
        if (!projection) return;
        const point = projection.fromLatLngToDivPixel(new google.maps.LatLng(lat, lng));
        if (point) {
          this.div.style.left = `${point.x}px`;
          this.div.style.top = `${point.y}px`;
        }
      }

      onRemove() {
        if (this.div?.parentNode) {
          this.div.parentNode.removeChild(this.div);
        }
        this.div = null;
      }
    }

    const overlay = new EngSengPinOverlay();
    overlay.setMap(map);
    overlayRef.current = overlay;

    return () => {
      overlay.setMap(null);
      overlayRef.current = null;
    };
  }, [map, lat, lng, venueName]);

  return null;
}

/** Resolves exact Eng Seng Restaurant coordinates & live Google Maps URI using Places API (New) */
function LivePlaceResolver({
  onResolved,
}: {
  onResolved: (info: LivePlaceInfo) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary("places");
  const onResolvedRef = useRef(onResolved);
  onResolvedRef.current = onResolved;
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    const queryKey = "Eng Seng Restaurant 9007 Tampines Street 93 Singapore 528841";
    if (!placesLib || !map) return;
    if (lastFetchedKeyRef.current === queryKey) return;

    let cancelled = false;

    const runLookup = async () => {
      try {
        const { Place } = placesLib;
        const { places } = await Place.searchByText({
          textQuery: queryKey,
          fields: [
            "displayName",
            "location",
            "formattedAddress",
            "googleMapsURI",
            "rating",
            "userRatingCount",
          ],
          maxResultCount: 1,
          language: "en",
          region: "SG",
        });

        const match = places?.[0];
        if (!cancelled && match?.location) {
          const lat = match.location.lat();
          const lng = match.location.lng();
          map.panTo({ lat, lng });
          onResolvedRef.current({
            lat,
            lng,
            formattedAddress: match.formattedAddress ?? undefined,
            googleMapsURI: match.googleMapsURI ?? undefined,
            rating: match.rating ?? undefined,
            userRatingCount: match.userRatingCount ?? undefined,
          });
        }
        if (!cancelled) {
          lastFetchedKeyRef.current = queryKey;
        }
      } catch (err) {
        if (!cancelled) {
          lastFetchedKeyRef.current = queryKey;
        }
        console.warn("Places lookup fallback to verified screenshot coordinates:", err);
      }
    };

    if (!inFlightRef.current || inFlightRef.current.key !== queryKey) {
      inFlightRef.current = { key: queryKey, promise: runLookup() };
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  return null;
}

function RecenterControl({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  return (
    <button
      type="button"
      onClick={() => {
        if (!map) return;
        map.panTo({ lat, lng });
        map.setZoom(16);
      }}
      aria-label="Center map on Eng Seng Restaurant"
      className="karam-social-btn flex h-10 w-10 items-center justify-center rounded-full"
    >
      <Crosshair className="h-4.5 w-4.5 text-[#1a1204]" strokeWidth={2.4} aria-hidden="true" />
    </button>
  );
}

export function GoldenGoogleMap({
  venueName,
  floorLabel,
  fallbackCenter,
  fallbackDirectionsUrl,
  onPlaceResolved,
}: GoldenGoogleMapProps) {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || "";
  const [theme, setTheme] = useState<MapTheme>("gold");
  const [center, setCenter] = useState(fallbackCenter);
  const [directionsUrl, setDirectionsUrl] = useState(fallbackDirectionsUrl);
  const [showPinCard, setShowPinCard] = useState(false);

  const handleResolved = useCallback((info: LivePlaceInfo) => {
    setCenter({ lat: info.lat, lng: info.lng });
    if (info.googleMapsURI) {
      setDirectionsUrl(info.googleMapsURI);
    }
    onPlaceResolved?.(info);
  }, [onPlaceResolved]);

  if (!apiKey) {
    const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
      "Eng Seng Restaurant 9007 Tampines Street 93 Singapore 528841"
    )}&z=16&output=embed`;
    return (
      <div className="relative h-[380px] w-full overflow-hidden bg-[#08120e] sm:h-[440px] md:h-full md:min-h-[520px]">
        <iframe
          title={venueName}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0 [filter:grayscale(0.28)_contrast(1.06)_brightness(0.9)]"
        />
        <div className="karam-liquid-glass absolute right-3 bottom-3 left-3 z-20 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 sm:right-auto sm:max-w-[380px] sm:flex-nowrap">
          <div className="flex min-w-0 items-center gap-2">
            <MapPin className="h-4.5 w-4.5 shrink-0 text-[#e7c673]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-display-serif truncate text-[13.5px] font-bold text-[#fbf0c4]">
                {venueName}
              </p>
              <p className="truncate text-[11px] text-[#e7c673]">{floorLabel}</p>
            </div>
          </div>
          <a
            href={fallbackDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="karam-gold-btn inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11.5px] font-bold text-[#1a1204]"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#1a1204]" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[380px] w-full overflow-hidden sm:h-[440px] md:h-full md:min-h-[520px]">
      <APIProvider apiKey={apiKey} language="en" region="SG">
        <GoogleMap
          defaultCenter={fallbackCenter}
          defaultZoom={16}
          gestureHandling="greedy"
          disableDefaultUI
          zoomControl
          fullscreenControl={false}
          streetViewControl={false}
          mapTypeControl={false}
          styles={theme === "gold" ? GOLDEN_MAP_STYLES : MONO_MAP_STYLES}
          internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
          className="h-full w-full"
        >
          <LivePlaceResolver onResolved={handleResolved} />
          <GoldenEmblemOverlay
            lat={center.lat}
            lng={center.lng}
            venueName={venueName}
            onClick={() => setShowPinCard((prev) => !prev)}
          />

          {/* Top-right style switcher + recenter controls */}
          <div className="pointer-events-auto absolute top-3 right-3 z-20 flex items-center gap-2">
            <div className="karam-liquid-pill flex overflow-hidden rounded-full p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setTheme("gold")}
                className={`rounded-full px-3.5 py-1.5 transition ${
                  theme === "gold"
                    ? "karam-gold-btn text-[#1a1204]"
                    : "text-[#f3dc93] hover:text-[#fbf0c4]"
                }`}
              >
                Gold
              </button>
              <button
                type="button"
                onClick={() => setTheme("mono")}
                className={`rounded-full px-3.5 py-1.5 transition ${
                  theme === "mono"
                    ? "karam-gold-btn text-[#1a1204]"
                    : "text-[#f3dc93] hover:text-[#fbf0c4]"
                }`}
              >
                B&amp;W
              </button>
            </div>
            <RecenterControl lat={center.lat} lng={center.lng} />
          </div>
        </GoogleMap>
      </APIProvider>

      {/* Compact interactive pin details overlay */}
      {showPinCard && (
        <div className="karam-liquid-glass absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:right-auto sm:max-w-[360px]">
          <div className="min-w-0">
            <p className="font-display-serif truncate text-base font-bold text-[#fbf0c4]">
              {venueName}
            </p>
            <p className="mt-0.5 text-xs text-[#e7c673]">{floorLabel}</p>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="karam-gold-btn inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-[#1a1204]"
          >
            <span>Route</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#1a1204]" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
