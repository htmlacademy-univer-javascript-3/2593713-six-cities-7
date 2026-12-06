import { memo, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Offer } from '../../types/offer';

const defaultIcon = L.icon({
  iconUrl: 'img/pin.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
});

const activeIcon = L.icon({
  iconUrl: 'img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
});

type MapProps = {
  offers: Offer[];
  activeOfferId?: string | null;
  className?: string;
};

function Map({ offers, activeOfferId, className = 'cities__map map' }: MapProps): JSX.Element {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (containerRef.current === null) {
      return;
    }

    const map = L.map(containerRef.current, {
      center: [offers[0].location.latitude, offers[0].location.longitude],
      zoom: 12,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const markers = offers.map((offer) => {
      const marker = L.marker(
        [offer.location.latitude, offer.location.longitude],
        { icon: defaultIcon }
      );
      marker.addTo(map);
      return marker;
    });

    mapRef.current = map;
    markersRef.current = markers;

    return () => {
      markers.forEach((marker) => marker.remove());
      map.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, [offers]);

  useEffect(() => {
    markersRef.current.forEach((marker, index) => {
      const isActive = offers[index].id === activeOfferId;
      marker.setIcon(isActive ? activeIcon : defaultIcon);
    });
  }, [activeOfferId, offers]);

  return <div className={className} ref={containerRef}></div>;
}

const MemoizedMap = memo(Map);
export default MemoizedMap;
