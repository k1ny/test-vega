import { useCallback, useEffect, useRef, useState } from "react";
import { FlightSimulator } from "@/shared/lib/flight-simulator";
import type { FlightUpdate } from "@/shared/lib/flight-simulator";
import type { RoutePoint } from "@/shared/types/route";

const DEFAULT_SPEED = 300;

export interface SimulatorState {
  position: RoutePoint | null;
  isFlying: boolean;
  speedKmh: number;
}

export function useFlightSimulator() {
  const simulatorRef = useRef<FlightSimulator | null>(null);
  const unsubRef = useRef<(() => void) | null>(null);

  const [state, setState] = useState<SimulatorState>({
    position: null,
    isFlying: false,
    speedKmh: DEFAULT_SPEED,
  });

  const init = useCallback(
    (route: RoutePoint[], onUpdate: (update: FlightUpdate) => void) => {
      unsubRef.current?.();
      simulatorRef.current?.pause();

      const simulator = new FlightSimulator({ route, speedKmh: DEFAULT_SPEED });

      unsubRef.current = simulator.subscribe((update) => {
        onUpdate(update);
        setState((state) => ({
          ...state,
          position: update.position,
          ...(update.isFinished && { isFlying: false }),
        }));
      });

      simulatorRef.current = simulator;
      setState({
        position: route[0] ?? null,
        isFlying: false,
        speedKmh: DEFAULT_SPEED,
      });
    },
    [],
  );

  const start = useCallback(() => {
    simulatorRef.current?.start();
    setState((state) => ({ ...state, isFlying: true }));
  }, []);

  const pause = useCallback(() => {
    simulatorRef.current?.pause();
    setState((state) => ({ ...state, isFlying: false }));
  }, []);

  const reset = useCallback(() => {
    simulatorRef.current?.reset();
    setState((state) => ({ ...state, isFlying: false }));
  }, []);

  const setSpeed = useCallback((speedKmh: number) => {
    simulatorRef.current?.setSpeedKmh(speedKmh);
    setState((state) => ({ ...state, speedKmh }));
  }, []);

  useEffect(() => {
    return () => {
      unsubRef.current?.();
      simulatorRef.current?.pause();
    };
  }, []);

  return { state, init, start, pause, reset, setSpeed };
}
