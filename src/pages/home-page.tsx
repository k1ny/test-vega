import { PageLayout } from "@/layouts/page-layout";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";

export function HomePage() {
  return (
    <PageLayout header='Главная'>
      <div className="flex flex-col justify-center items-center h-full gap-6">
        <Badge className="w-fit">
          Тестовое задание
        </Badge>
        <div className="flex flex-col gap-1 justify-center items-center">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Симулятор полёта
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground md:text-lg text-center">
            Мини-приложение для визуализации маршрута на карте и симуляции движения
            самолёта по точкам с управлением из интерфейса.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg">Загрузить маршрут</Button>
            <Button size="lg" variant="outline">
              Запустить полёт
            </Button>
          </div>
        </div>

      </div>

    </PageLayout>
  );
}
