import 'leaflet/dist/leaflet.css';
import type { Place } from "../api/Place";
import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';

interface MapProps {
	place: Place | null ; //place OR null
}
function MapUpdater({ place }: { place: Place | null }) {
	const map = useMap();
	useEffect(() => {
		if (place) {
			map.flyTo([place.latitude, place.longitude]);
		}
	}, [place, map]);
	return null;
}

export default function Map({ place }: MapProps) {
	return <div className="h-full">
		<MapContainer
			center={[40.7, -74]}
			zoom={12}
			scrollWheelZoom
			style={{ height: '100%', width: '100%' }}
		>
			<TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
			{place && <Marker position={[place.latitude, place.longitude]} />}
			<MapUpdater place={place} />
		</MapContainer>
	</div>
}