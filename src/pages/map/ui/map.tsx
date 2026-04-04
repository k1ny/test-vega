import { useRef, useState } from "react";
import { FlightControlPanel } from "./flight-control-panel";
import pointsApi from "@/shared/api/points/get";
import "ol/ol.css";
import { useFlightMap } from "../hooks/use-flight-map";
import { useFlightSimulator } from "../hooks/use-flight-simulator";

export const MapContainer = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { applyUpdate, setRoute } = useFlightMap(containerRef);
  const { init, start, state, setSpeed, pause, reset } = useFlightSimulator();

  const [routeCount, setRouteCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoadRoute = async () => {
    setError(null);
    setIsLoading(true);

    try {
      const route = await pointsApi.getRoute();

      if (route.length < 2) {
        setError("Маршрут должен содержать минимум 2 точки.");
        return;
      }

      setRoute(route);
      init(route, applyUpdate);
      setRouteCount(route.length);
    } catch {
      setError("Не удалось загрузить маршрут. Попробуйте ещё раз.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStart = () => {
    if (routeCount < 2) {
      setError("Сначала загрузите маршрут.");
      return;
    }
    setError(null);
    start();
  };

  return (
    <div className="relative h-full min-h-[calc(100vh-3rem)] w-full">
      <div ref={containerRef} className="h-full w-full" />
      <FlightControlPanel
        speedKmh={state.speedKmh}
        isRouteLoading={isLoading}
        routePointsCount={routeCount}
        isFlying={state.isFlying}
        currentPosition={state.position}
        error={error}
        onSpeedChange={setSpeed}
        onLoadRoute={handleLoadRoute}
        onStartFlight={handleStart}
        onPauseFlight={pause}
        onResetFlight={reset}
      />
    </div>
  );
};
