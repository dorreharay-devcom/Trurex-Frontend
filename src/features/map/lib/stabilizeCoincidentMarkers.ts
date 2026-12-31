import type { MapMarkerItem } from '~/features/map/types/mapMarker';
import { groupBy } from '~/shared/lib/data/grouping';

const COINCIDENCE_DECIMALS = 6;
const FIXED_OFFSET_RADIUS_DEG = 0.00003;

function coordKey(marker: MapMarkerItem): string {
  return `${marker.latitude.toFixed(COINCIDENCE_DECIMALS)}:${marker.longitude.toFixed(COINCIDENCE_DECIMALS)}`;
}

function fanOutAroundPoint(group: MapMarkerItem[]): MapMarkerItem[] {
  const sorted = [...group].sort((a, b) => a.id.localeCompare(b.id));
  return sorted.map((marker, index) => {
    const angle = (2 * Math.PI * index) / sorted.length - Math.PI / 2;
    return {
      ...marker,
      latitude: marker.latitude + FIXED_OFFSET_RADIUS_DEG * Math.sin(angle),
      longitude: marker.longitude + FIXED_OFFSET_RADIUS_DEG * Math.cos(angle),
    };
  });
}

export function stabilizeCoincidentMarkers(markers: MapMarkerItem[]): MapMarkerItem[] {
  if (markers.length < 2) return markers;
  return Array.from(groupBy(markers, coordKey).values()).flatMap((group) =>
    group.length === 1 ? group : fanOutAroundPoint(group),
  );
}
