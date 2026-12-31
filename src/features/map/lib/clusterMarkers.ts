import type { MapMarkerItem } from '~/features/map/types/mapMarker';
import { groupBy } from '~/shared/lib/data/grouping';

export const MAP_CLUSTER_MIN_LAT_DELTA = 0.09;
export const MAP_CLUSTER_MIN_COUNT = 72;
export const MAP_CLUSTER_MIN_GROUP = 3;

function sumOf(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

function clusterMarker(key: string, group: MapMarkerItem[]): MapMarkerItem {
  const count = group.length;
  const [first] = group;
  return {
    id: `cluster:${key}`,
    latitude: sumOf(group.map((marker) => marker.latitude)) / count,
    longitude: sumOf(group.map((marker) => marker.longitude)) / count,
    title: `${count} Rex`,
    pinType: first.pinType,
    glyph: String(count > 99 ? '99+' : count),
    pinColor: first.pinColor,
    clusterCount: count,
    memberCoords: group.map(({ latitude, longitude }) => ({ latitude, longitude })),
  };
}

export function clusterMapMarkers(
  markers: MapMarkerItem[],
  latitudeDelta: number,
): MapMarkerItem[] {
  if (
    markers.length < MAP_CLUSTER_MIN_COUNT ||
    !Number.isFinite(latitudeDelta) ||
    latitudeDelta < MAP_CLUSTER_MIN_LAT_DELTA
  ) {
    return markers;
  }

  const cellSize = Math.max(latitudeDelta / 6, 0.012);
  const cellKey = (marker: MapMarkerItem) =>
    `${Math.floor(marker.latitude / cellSize)}:${Math.floor(marker.longitude / cellSize)}`;

  return Array.from(groupBy(markers, cellKey)).flatMap(([key, group]) =>
    group.length < MAP_CLUSTER_MIN_GROUP ? group : [clusterMarker(key, group)],
  );
}
