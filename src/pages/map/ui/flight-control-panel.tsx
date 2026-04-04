import type { RoutePoint } from "@/shared/types/route";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { LoadingButton } from "@/shared/ui/loading-button";
import { Slider } from "@/shared/ui/slider";
import { cn } from "@/shared/utils/cn";
import { MapIcon, Play, RotateCcw, Square, X } from "lucide-react";
import { useState } from "react";

const formatCoordinate = (value: number | null) =>
  value === null ? "—" : value.toFixed(5);

interface FlightControlPanelProps {
  speedKmh: number;
  isRouteLoading: boolean;
  routePointsCount: number;
  isFlying: boolean;
  currentPosition: RoutePoint | null;
  error: string | null;
  onSpeedChange: (value: number) => void;
  onLoadRoute: () => void;
  onStartFlight: () => void;
  onPauseFlight: () => void;
  onResetFlight: () => void;
}

export const FlightControlPanel = ({
  speedKmh,
  isRouteLoading,
  routePointsCount,
  isFlying,
  currentPosition,
  error,
  onSpeedChange,
  onLoadRoute,
  onStartFlight,
  onPauseFlight,
  onResetFlight,
}: FlightControlPanelProps) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="absolute right-4 top-4 z-10 w-[min(360px,calc(100%-2rem))] max-w-[360px] overflow-hidden">
      <div
        className={cn(
          "transition-all duration-300 ease-in-out origin-top-right hover:opacity-100",
          isOpen
            ? "h-[380px] scale-100 opacity-100"
            : "h-24 scale-95 opacity-90 cursor-pointer",
        )}
        tabIndex={0}
        onClick={() => {
          if (!isOpen) {
            setIsOpen(true);
          }
        }}
        onKeyDown={(event) => {
          if (!isOpen && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
        role="button"
      >
        <Card
          className={cn(
            "flex h-full flex-col overflow-hidden py-4 gap-0",
            !isOpen && "flex-row items-center justify-between p-4",
          )}
        >
          {isOpen ? (
            <>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <CardTitle>Управление картой</CardTitle>
                    <CardDescription>
                      Параметры симуляции и запуск полёта по загруженному
                      маршруту.
                    </CardDescription>
                  </div>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="ghost"
                    onClick={() => setIsOpen(false)}
                    aria-label="Свернуть панель"
                  >
                    <X />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="flex-1 space-y-3 overflow-y-auto">
                <div className="space-y-1">
                  <p className="text-sm font-medium">Скорость самолёта</p>
                  <p className="text-xs text-muted-foreground">
                    {speedKmh} км/ч
                  </p>
                  <Slider
                    min={50}
                    max={1000}
                    step={10}
                    value={[speedKmh]}
                    onValueChange={(value) => onSpeedChange(value[0] ?? 300)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <LoadingButton
                    onClick={onLoadRoute}
                    loading={isRouteLoading}
                    className="col-span-2"
                  >
                    {"Загрузить маршрут"}
                  </LoadingButton>
                  <Button
                    className={
                      isFlying
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-green-500 text-white hover:bg-green-600"
                    }
                    onClick={isFlying ? onPauseFlight : onStartFlight}
                    disabled={isRouteLoading}
                  >
                    {isFlying ? (
                      <span className="flex items-center gap-2">
                        <Square className="size-4" />
                        Стоп
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Play className="size-4" />
                        Старт
                      </span>
                    )}
                  </Button>
                  <Button
                    onClick={onResetFlight}
                    variant="outline"
                    disabled={routePointsCount < 2}
                  >
                    <RotateCcw />
                    Сброс
                  </Button>
                </div>

                <div className="space-y-1 rounded-md border p-3 text-sm">
                  <p>Точек в маршруте: {routePointsCount}</p>
                  <p>Текущая позиция:</p>
                  <p>
                    lat: {formatCoordinate(currentPosition?.lat ?? null)}, lon:{" "}
                    {formatCoordinate(currentPosition?.lon ?? null)}
                  </p>
                </div>

                {error && <p className="text-sm text-destructive">{error}</p>}
              </CardContent>
            </>
          ) : (
            <>
              <div>
                <CardTitle className="text-sm">Управление картой</CardTitle>
                <CardDescription className="text-xs">
                  Нажмите, чтобы открыть
                </CardDescription>
              </div>
              <div className="rounded-full bg-primary p-2 text-primary-foreground">
                <MapIcon />
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};
