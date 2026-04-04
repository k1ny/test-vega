import type { Coordinate } from "ol/coordinate";
import { fromLonLat } from "ol/proj";
import Feature from "ol/Feature";
import LineString from "ol/geom/LineString";
import type { RoutePoint } from "@/shared/types/route";

export const toCoord = (p: RoutePoint): Coordinate =>
  fromLonLat([p.lon, p.lat]);

export const setLineCoords = (
  feature: Feature<LineString> | null,
  coords: Coordinate[],
) => {
  feature?.getGeometry()?.setCoordinates(coords);
};

export function splitRoute(
  route: Coordinate[],
  segmentIndex: number,
  current: Coordinate,
) {
  const clamp = Math.min(Math.max(segmentIndex, 0), route.length - 2);

  return {
    completed: [...route.slice(0, clamp + 1), current],
    remaining: [current, ...route.slice(clamp + 1)],
  };
}
