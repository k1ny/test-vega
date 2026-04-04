import { SidebarMenuButton } from '@/shared/ui/sidebar'
import { Link } from '@tanstack/react-router'
import type { LucideIcon } from 'lucide-react'

export const AppInfo = ({
  info: { logo: Logo, name },
}: {
  info: {
    logo: LucideIcon
    name: string
  }
}) => (
  <SidebarMenuButton size='lg' asChild>
    <Link to='/'>
      <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg'>
        <Logo className='size-6' />
      </div>
      <div className='grid flex-1 text-left text-sm leading-tight'>
        <span className='truncate font-medium'>{name}</span>
      </div>
    </Link>
  </SidebarMenuButton>
)
