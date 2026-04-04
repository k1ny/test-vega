import * as turf from "@turf/turf";
import type { RoutePoint } from "@/shared/types/route";

export interface FlightUpdate {
  position: RoutePoint;
  bearing: number;
  progress: number;
  segmentIndex: number;
  isFinished: boolean;
}

export type FlightListener = (update: FlightUpdate) => void;

interface Segment {
  from: RoutePoint;
  to: RoutePoint;
  distanceMeters: number;
  bearingDegrees: number;
  cumulativeStartMeters: number;
}

export interface FlightSimulatorOptions {
  route?: RoutePoint[];
  speedKmh?: number;
}

export class FlightSimulator {
  private route: RoutePoint[] = [];
  private segments: Segment[] = [];

  private totalDistanceMeters = 0;
  private distanceTraveledMeters = 0;
  private speedMetersPerSecond = 300 / 3.6;
  private isFinished = false;

  private listeners = new Set<FlightListener>();
  private frameId: number | null = null;
  private lastTimestamp = 0;

  constructor(options?: FlightSimulatorOptions) {
    if (options?.speedKmh) this.setSpeedKmh(options.speedKmh);
    if (options?.route) this.setRoute(options.route);
  }

  setRoute(route: RoutePoint[]) {
    this.route = route.map((p) => ({ ...p }));
    this.buildSegments();
    this.reset();
  }

  setSpeedKmh(kmh: number) {
    if (Number.isFinite(kmh) && kmh > 0) {
      this.speedMetersPerSecond = kmh / 3.6;
    }
  }

  start() {
    if (this.route.length < 2 || this.frameId !== null) return;
    if (this.isFinished) this.resetState();

    this.lastTimestamp = 0;
    this.frameId = requestAnimationFrame(this.tick);
  }

  pause() {
    this.cancelFrame();
  }

  reset() {
    this.cancelFrame();
    this.resetState();
    if (this.route.length > 0) this.emit();
  }

  subscribe(listener: FlightListener) {
    this.listeners.add(listener);
    if (this.route.length > 0) listener(this.currentUpdate());
    return () => this.listeners.delete(listener);
  }

  private buildSegments() {
    this.segments = [];
    this.totalDistanceMeters = 0;

    for (let i = 0; i < this.route.length - 1; i++) {
      const from = this.route[i];
      const to = this.route[i + 1];

      const fromPt = turf.point([from.lon, from.lat]);
      const toPt = turf.point([to.lon, to.lat]);

      const distanceMeters = turf.distance(fromPt, toPt, { units: "meters" });
      const bearingDegrees = turf.bearing(fromPt, toPt);

      this.segments.push({
        from,
        to,
        distanceMeters,
        bearingDegrees,
        cumulativeStartMeters: this.totalDistanceMeters,
      });

      this.totalDistanceMeters += distanceMeters;
    }
  }

  private interpolate(distanceMeters: number): RoutePoint {
    for (const seg of this.segments) {
      const segEnd = seg.cumulativeStartMeters + seg.distanceMeters;
      if (distanceMeters > segEnd) continue;

      const local = distanceMeters - seg.cumulativeStartMeters;
      const origin = turf.point([seg.from.lon, seg.from.lat]);
      const dest = turf.destination(origin, local, seg.bearingDegrees, {
        units: "meters",
      });

      const [lon, lat] = dest.geometry.coordinates;
      return { lon, lat };
    }

    return { ...this.route.at(-1)! };
  }

  private currentSegmentIndex() {
    for (let i = 0; i < this.segments.length; i++) {
      const seg = this.segments[i];
      if (
        this.distanceTraveledMeters <=
        seg.cumulativeStartMeters + seg.distanceMeters
      ) {
        return i;
      }
    }
    return this.segments.length - 1;
  }

  private currentUpdate(): FlightUpdate {
    if (this.route.length === 0) {
      return {
        position: { lat: 0, lon: 0 },
        bearing: 0,
        progress: 0,
        segmentIndex: 0,
        isFinished: true,
      };
    }

    if (this.isFinished || this.totalDistanceMeters === 0) {
      return {
        position: { ...this.route.at(-1)! },
        bearing: this.segments.at(-1)?.bearingDegrees ?? 0,
        progress: 1,
        segmentIndex: this.segments.length - 1,
        isFinished: true,
      };
    }

    const segmentIndex = this.currentSegmentIndex();

    return {
      position: this.interpolate(this.distanceTraveledMeters),
      bearing: this.segments[segmentIndex]?.bearingDegrees ?? 0,
      progress: this.distanceTraveledMeters / this.totalDistanceMeters,
      segmentIndex,
      isFinished: false,
    };
  }

  private tick = (timestamp: number) => {
    if (this.lastTimestamp === 0) this.lastTimestamp = timestamp;

    const deltaMs = timestamp - this.lastTimestamp;
    this.lastTimestamp = timestamp;

    this.distanceTraveledMeters +=
      this.speedMetersPerSecond * (deltaMs / 1000);

    if (this.distanceTraveledMeters >= this.totalDistanceMeters) {
      this.distanceTraveledMeters = this.totalDistanceMeters;
      this.isFinished = true;
    }

    this.emit();

    if (this.isFinished) {
      this.frameId = null;
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  private emit() {
    const update = this.currentUpdate();
    this.listeners.forEach((l) => l(update));
  }

  private cancelFrame() {
    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }

  private resetState() {
    this.distanceTraveledMeters = 0;
    this.isFinished = this.route.length < 2;
  }
}
