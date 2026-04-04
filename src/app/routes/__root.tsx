import { AppLayout } from "@/layouts/app-layout";
import { Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: function LayoutRoute() {
    return (
      <AppLayout>
        <Outlet />
      </AppLayout>
    );
  },
});
