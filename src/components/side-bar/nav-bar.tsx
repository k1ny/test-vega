import type { LucideIcon } from 'lucide-react'

import { Link } from '@tanstack/react-router'

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
} from '@/shared/ui/sidebar'

export const NavGroup = ({
  items,
  label,
}: {
  label: string
  items: {
    title: string
    url: string
    icon?: LucideIcon
  }[]
}) => (
  <SidebarGroup>
    <SidebarGroupLabel>{label}</SidebarGroupLabel>
    <SidebarMenu>
      {items.map(({ title, url, icon: Icon }) => (
        <SidebarMenuButton key={title} tooltip={title} asChild>
          <Link
            activeOptions={{ exact: true, includeSearch: false }}
            activeProps={{ 'data-active': true }}
            to={url}
          >
            {Icon && <Icon />}
            <span>{title}</span>
          </Link>
        </SidebarMenuButton>
      ))}
    </SidebarMenu>
  </SidebarGroup>
)
