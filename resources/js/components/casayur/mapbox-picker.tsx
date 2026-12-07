import { useEffect, useRef, useState } from 'react';
import { usePage } from '@inertiajs/react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

type MapboxPickerProps = {
    lat: number;
    lng: number;
    onChange: (lat: number, lng: number) => void;
};

const DEFAULT_LAT = -6.9141;
const DEFAULT_LNG = 109.3789;
const MAP_STYLE_LIGHT = 'mapbox://styles/mapbox/streets-v12';
const MAP_STYLE_DARK = 'mapbox://styles/mapbox/dark-v11';

function currentMapStyle() {
    return document.documentElement.classList.contains('dark') ? MAP_STYLE_DARK : MAP_STYLE_LIGHT;
}

export function MapboxPicker({ lat, lng, onChange }: MapboxPickerProps) {
    const page = usePage();
    const token =
        (page.props.mapboxToken as string | undefined) ||
        import.meta.env.VITE_MAPBOX_TOKEN ||
        '';

    const container = useRef<HTMLDivElement | null>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const marker = useRef<mapboxgl.Marker | null>(null);
    const start = useRef({
        lat: Number.isFinite(lat) ? lat : DEFAULT_LAT,
        lng: Number.isFinite(lng) ? lng : DEFAULT_LNG,
    });
    const [failed, setFailed] = useState(!token);

    useEffect(() => {
        if (!token || map.current || !container.current) {
            return;
        }

        try {
            mapboxgl.accessToken = token;

            const instance = new mapboxgl.Map({
                container: container.current,
                style: currentMapStyle(),
                center: [start.current.lng, start.current.lat],
                zoom: 15,
            });

            map.current = instance;

            marker.current = new mapboxgl.Marker({ draggable: true, color: '#1f6b47' })
                .setLngLat([start.current.lng, start.current.lat])
                .addTo(instance);

            marker.current.on('dragend', () => {
                if (!marker.current) {
                    return;
                }

                const position = marker.current.getLngLat();
                onChange(position.lat, position.lng);
            });
        } catch {
            setFailed(true);
        }

        return () => {
            marker.current?.remove();
            map.current?.remove();
            marker.current = null;
            map.current = null;
        };
    }, [token]);

    useEffect(() => {
        const observer = new MutationObserver(() => {
            map.current?.setStyle(currentMapStyle());
        });

        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!map.current || !marker.current) {
            return;
        }

        const current = marker.current.getLngLat();

        if (Math.abs(current.lat - lat) < 1e-9 && Math.abs(current.lng - lng) < 1e-9) {
            return;
        }

        marker.current.setLngLat([lng, lat]);
        map.current.flyTo({ center: [lng, lat], zoom: Math.max(map.current.getZoom(), 14) });
    }, [lat, lng]);

    if (failed) {
        return (
            <div className="rounded-xl border border-line bg-background p-4 text-xs text-muted-ink">
                <p className="font-semibold text-ink">Peta belum dapat dimuat.</p>
                <p className="mt-1">
                    Titik antar tetap tercatat pada {lat.toFixed(5)}, {lng.toFixed(5)}. Hubungi admin bila peta tidak muncul.
                </p>
            </div>
        );
    }

    return (
        <div className="group relative overflow-hidden rounded-xl border border-line shadow-sm transition-all hover:shadow-md">
            <div ref={container} className="h-[250px] w-full" />
        </div>
    );
}
