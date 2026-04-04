import { PageLayout } from "@/layouts/page-layout";
import { MapContainer } from "./map";

export const MapPage = () => {

  return (
    <PageLayout
      header="Карта"
      classNames={{ main: "p-0 overflow-hidden" }}
    >
      <MapContainer/>
    </PageLayout>
  );
};
