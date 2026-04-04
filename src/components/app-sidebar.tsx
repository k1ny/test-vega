import {
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  Sidebar,
} from "@/shared/ui/sidebar";
import { House, Map, PlaneIcon } from "lucide-react";
import { AppInfo } from "./app-info";
import { SidebarContentTeleport } from "./side-bar/sidebar-content-teleport";
import { Separator } from "@/shared/ui/separator";
import { NavGroup } from "./side-bar/nav-bar";
import { NavUser } from "./nav-user";

const data = {
  info: {
    logo: PlaneIcon,
    name: "Симулятор полёта",
  },
  navMain: [
    {
      title: "Главная",
      url: "/",
      icon: House,
    },
    {
      title: "Карта",
      url: "/map",
      icon: Map,
    },
  ],
};

export const AppSidebar = (props: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <AppInfo info={data.info} />
      </SidebarHeader>
      <SidebarContentTeleport.Slot asChild>
        <SidebarContent>
          <Separator />
          <NavGroup items={data.navMain} label="Основное меню" />
        </SidebarContent>
      </SidebarContentTeleport.Slot>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
};
