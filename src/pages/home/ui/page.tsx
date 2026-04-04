import { PageLayout } from "@/layouts/page-layout";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Link } from "@tanstack/react-router";

export function HomePage() {
  return (
    <PageLayout header="Главная">
      <div className="flex flex-col justify-center items-center h-full gap-6">
        <Badge className="w-fit">Тестовое задание</Badge>
        <div className="flex flex-col gap-2 justify-center items-center">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Симулятор полёта
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg text-center">
            Мини-приложение для визуализации маршрута на карте и симуляции
            движения самолёта по точкам с управлением из интерфейса.
          </p>

          <Button size="lg" asChild>
            <Link to="/map">Начать работу</Link>
          </Button>
        </div>
      </div>
    </PageLayout>
  );
}
