import { useCallback, useEffect, useRef } from "react";
import Map from "ol/Map";
import View from "ol/View";
import Feature from "ol/Feature";
import LineString from "ol/geom/LineString";
import Point from "ol/geom/Point";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import { Circle as CircleStyle, Fill, Icon, Stroke, Style } from "ol/style";

import type { RoutePoint } from "@/shared/types/route";
import type { FlightUpdate } from "@/shared/lib/flight-simulator";
import {
  setLineCoords,
  splitRoute,
  toCoord,
} from "../../../shared/utils/route";

const PLANE_IMAGE_HEADING_OFFSET_DEG = -90;

const completedStyle = new Style({
  stroke: new Stroke({
    color: "#0b83ba",
    width: 4,
    lineCap: "round",
    lineJoin: "round",
  }),
});

const remainingStyle = new Style({
  stroke: new Stroke({
    color: "#0ea5e9",
    width: 3,
    lineDash: [9, 9],
    lineCap: "round",
    lineJoin: "round",
  }),
});

const waypointStyle = [
  new Style({
    image: new CircleStyle({
      radius: 7,
      fill: new Fill({ color: "rgba(255,255,255,0.95)" }),
      stroke: new Stroke({ color: "#0284c7", width: 2.5 }),
    }),
  }),
  new Style({
    image: new CircleStyle({
      radius: 2.5,
      fill: new Fill({ color: "#0ea5e9" }),
    }),
  }),
];

export function useFlightMap(
  containerRef: React.RefObject<HTMLDivElement | null>,
) {
  const mapRef = useRef<Map | null>(null);
  const completedRef = useRef<Feature<LineString> | null>(null);
  const remainingRef = useRef<Feature<LineString> | null>(null);
  const planeRef = useRef<Feature<Point> | null>(null);
  const planeIconRef = useRef<Icon | null>(null);
  const waypointSrc = useRef(new VectorSource());
  const routeSrc = useRef(new VectorSource());
  const planeSrc = useRef(new VectorSource());
  const routeCoords = useRef<ReturnType<typeof toCoord>[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const completedFeat = new Feature(new LineString([]));
    const remainingFeat = new Feature(new LineString([]));
    completedFeat.setStyle(completedStyle);
    remainingFeat.setStyle(remainingStyle);

    const icon = new Icon({
      src: "/plane.png",
      anchor: [0.5, 0.5],
      scale: 0.6,
      rotateWithView: false,
    });
    const planeFeat = new Feature<Point>();
    planeFeat.setStyle(new Style({ image: icon }));

    routeSrc.current.addFeatures([remainingFeat, completedFeat]);
    planeSrc.current.addFeature(planeFeat);

    mapRef.current = new Map({
      target: containerRef.current,
      layers: [
        new TileLayer({ source: new OSM() }),
        new VectorLayer({ source: routeSrc.current, zIndex: 20 }),
        new VectorLayer({
          source: waypointSrc.current,
          zIndex: 30,
          style: waypointStyle,
        }),
        new VectorLayer({ source: planeSrc.current, zIndex: 40 }),
      ],
      view: new View({
        center: fromLonLat([30.3351, 59.9343]),
        zoom: 10,
      }),
    });

    completedRef.current = completedFeat;
    remainingRef.current = remainingFeat;
    planeRef.current = planeFeat;
    planeIconRef.current = icon;

    return () => {
      mapRef.current?.setTarget(undefined);
      mapRef.current = null;
      completedRef.current = null;
      remainingRef.current = null;
      planeRef.current = null;
      planeIconRef.current = null;
      routeSrc.current.clear();
      waypointSrc.current.clear();
      planeSrc.current.clear();
    };
  }, [containerRef]);

  const setRoute = useCallback((points: RoutePoint[]) => {
    const coords = points.map(toCoord);
    routeCoords.current = coords;

    waypointSrc.current.clear();
    waypointSrc.current.addFeatures(
      coords.map((c) => new Feature(new Point(c))),
    );

    const [first] = coords;
    if (first) {
      setLineCoords(completedRef.current, [first]);
      setLineCoords(remainingRef.current, coords);
      planeRef.current?.setGeometry(new Point(first));
    }

    mapRef.current?.getView().fit(new LineString(coords).getExtent(), {
      padding: [40, 40, 40, 40],
      duration: 500,
      maxZoom: 13,
    });
  }, []);

  const applyUpdate = useCallback((update: FlightUpdate) => {
    const coord = toCoord(update.position);

    const geom = planeRef.current?.getGeometry();
    if (geom instanceof Point) geom.setCoordinates(coord);
    else planeRef.current?.setGeometry(new Point(coord));

    const rotationDegrees = update.bearing + PLANE_IMAGE_HEADING_OFFSET_DEG;
    planeIconRef.current?.setRotation((rotationDegrees * Math.PI) / 180);
    planeRef.current?.changed();

    const route = routeCoords.current;
    if (route.length < 2) return;

    if (update.isFinished) {
      setLineCoords(completedRef.current, route);
      setLineCoords(remainingRef.current, []);
    } else {
      const { completed, remaining } = splitRoute(
        route,
        update.segmentIndex,
        coord,
      );
      setLineCoords(completedRef.current, completed);
      setLineCoords(remainingRef.current, remaining);
    }
  }, []);

  return { setRoute, applyUpdate };
}
