import React, { useEffect, useRef, useState } from 'react';
import { GLOBAL_BUREAUS } from '../data/content';
import { ArrowRight } from 'lucide-react';

interface GlobalMapProps {
  onExploreJourney?: () => void;
}

export const GlobalMap: React.FC<GlobalMapProps> = ({ onExploreJourney }) => {
  const mapRef = useRef<HTMLDivElement | null>(null);

  const [selected, setSelected] = useState<string | null>(null);
  const initialCenter: [number, number] = [20, 0];
  const initialZoom = 3;

  useEffect(() => {
    // Dynamically load Leaflet CSS + JS so we don't add a build dependency
    const leafletCss = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    const leafletJs = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';

    if (!document.querySelector(`link[href="${leafletCss}"]`)) {
      const l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = leafletCss;
      document.head.appendChild(l);
    }

    const loadScript = (src: string) =>
      new Promise<void>((resolve, reject) => {
        if ((window as any).L) return resolve();
        const s = document.createElement('script');
        s.src = src;
        s.async = true;
        s.onload = () => resolve();
        s.onerror = () => reject();
        document.body.appendChild(s);
      });

    let mapInstance: any = null;

    loadScript(leafletJs)
      .then(() => {
        const L = (window as any).L;
        if (!mapRef.current || !L) return;

        // Create map, add minimalist tile layer (no small labels) and markers
        mapInstance = L.map(mapRef.current, { zoomControl: false, attributionControl: false }).setView(initialCenter, initialZoom);
        // Minimalist base tiles (no small labels)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png', {
          maxZoom: 18,
        }).addTo(mapInstance);

        const markers: any[] = GLOBAL_BUREAUS.map((b) => {
          const pinHtml = `
            <span class="cp-pin">
              <span class="cp-pin-inner"></span>
            </span>`;

          const icon = L.divIcon({ className: 'cp-pin-icon', html: pinHtml, iconSize: [24, 24], iconAnchor: [12, 24] });
          const m = L.marker([b.latLng.lat, b.latLng.lng], { icon }).addTo(mapInstance);
          // show tooltip permanently for all bureau markers
          m.bindTooltip(`<strong>${b.city}</strong><span class='cp-label-muted'> (${b.country})</span>`, { direction: 'top', offset: [0, -12], permanent: true, className: 'cp-marker-label' });
          // On click, focus this country, open tooltip, and set selected state
          m.on('click', () => {
            const focusZoom = 6;
            mapInstance.setView(m.getLatLng(), focusZoom, { animate: true });
            setSelected(b.id);
            // lock zoom at focus level
            mapInstance.setMinZoom(focusZoom);
            mapInstance.setMaxZoom(focusZoom);
            m.openTooltip();
          });
          return m;
        });

        if (markers.length) {
          const group = L.featureGroup(markers);
          // Fit map to show all markers and lock zoom to a slightly tighter fitted level
          // reduce padding so the map appears a bit more zoomed-in by default
          mapInstance.fitBounds(group.getBounds().pad(0.1));
          const fittedZoom = mapInstance.getZoom();
          mapInstance.setMinZoom(fittedZoom);
          mapInstance.setMaxZoom(fittedZoom);
          mapInstance.scrollWheelZoom.disable();
          mapInstance.doubleClickZoom.disable();
          mapInstance.touchZoom.disable();
          mapInstance.boxZoom.disable();

          // Add a small reset control to restore initial view and relock
          const ResetControl = L.Control.extend({
            onAdd: function () {
              const el = L.DomUtil.create('div', 'cp-reset-control');
              el.title = 'Reset map view';
              el.innerHTML = '\u21BB';
              L.DomEvent.disableClickPropagation(el);
              L.DomEvent.on(el, 'click', () => {
                mapInstance.setView(initialCenter, initialZoom, { animate: true });
                mapInstance.setMinZoom(initialZoom);
                mapInstance.setMaxZoom(initialZoom);
                setSelected(null);
              });
              return el;
            }
          });

          L.control.zoom({ position: 'topright' }).addTo(mapInstance);
          new ResetControl({ position: 'topright' }).addTo(mapInstance);

          // no default selection: all tooltips are already permanent and visible
        }
      })
      .catch(() => {
        // If Leaflet fails to load, do nothing — map will gracefully degrade
      });

    return () => {
      if (mapInstance) mapInstance.remove();
    };
  }, []);

  return (
    <section id="global-presence" className="w-full bg-[#FAFAFA] text-[#111111] py-16 lg:py-20 relative overflow-hidden border-t border-[#E5E5E5] transition-colors duration-300">
      
      {/* Background Subtle Tech Grid & Glows */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(215,25,32,0.05),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 pb-6 border-b border-[#E5E5E5]">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#D71920]"></span>
              <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#777777] uppercase font-sans">
                GLOBAL PRESENCE
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#111111] leading-[1.1]">
              Wherever the Story Takes{' '}
              <span className="text-[#D71920] font-serif italic font-bold">
                Us.
              </span>
            </h2>

            <p className="text-[#555555] text-sm sm:text-base font-light max-w-xl leading-relaxed">
              With a presence across key global financial and cultural markets, we bring local perspectives to global executive conversations.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            {onExploreJourney && (
              <button
                onClick={onExploreJourney}
                className="group inline-flex items-center gap-3 px-7 py-3.5 border border-[#111111] hover:border-[#D71920] bg-white hover:bg-[#D71920] text-[#111111] hover:text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-md cursor-pointer"
              >
                <span>EXPLORE OUR JOURNEY</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {/* Large Full-Width Professional Map Container */}
        <div className="w-full bg-white p-3 sm:p-6 md:p-8 border border-[#E5E5E5] relative rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.06)] overflow-hidden">

          {/* World Map Canvas - interactive */}
          <div className="relative w-full h-[480px] sm:h-[620px] lg:h-[720px] rounded-xl overflow-hidden bg-[#F6F6F6] flex items-center justify-center border border-[#E5E5E5]">

            {/* Map container (Leaflet will render here) */}
            <div ref={mapRef} id="cornerpoint-map" className="absolute inset-4 rounded-lg overflow-hidden z-10" style={{ borderRadius: 12 }} />

            {/* Selected bureau info card */}
            <div className="absolute left-6 bottom-6 z-30">
              {selected ? (
                (() => {
                  const b = GLOBAL_BUREAUS.find((x) => x.id === selected);
                  if (!b) return null;
                  return (
                    <div className="bg-white shadow-lg p-4 rounded-lg w-64 border border-[#EAEAEA]">
                      <div className="text-xs text-[#777777] uppercase tracking-wider mb-1">Bureau</div>
                      <div className="font-semibold text-sm text-[#111111]">{b.city}</div>
                      <div className="text-xs text-[#D71920] font-semibold mt-1">{b.country}</div>
                      <div className="text-[12px] text-[#555555] mt-2">{b.studioCapabilities}</div>
                    </div>
                  );
                })()
              ) : null}
            </div>

            {/* Decorative SVG overlay removed (wires/arcs) per request for a cleaner map */}

            {/* When Leaflet is used, markers render inside the map. We keep this block for fallback or decorative labels if needed. */}
          </div>

        </div>

      </div>
    </section>
  );
};
