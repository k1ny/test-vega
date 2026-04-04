import { AppSidebar } from '@/components/app-sidebar'
import { SidebarContentTeleport } from '@/components/side-bar/sidebar-content-teleport'
import {
  SidebarInset,
  SidebarProvider,
} from '@/shared/ui/sidebar'


export const AppLayout = ({
  children,
}: {
  children: React.ReactNode
}) => (
  <SidebarProvider>
    <SidebarContentTeleport.Root>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarContentTeleport.Root>
  </SidebarProvider>
)
