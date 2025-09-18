
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Sidebar,
  SidebarHeader,
  SidebarHeaderTitle,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubContent,
} from '@/components/ui/sidebar';
import {
  Users,
  Settings,
  BookCopy,
  LayoutGrid,
  UserPlus,
  Cloud,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  items?: NavItem[];
};

const navItems: NavItem[] = [
    {
        href: '/dashboard',
        label: 'Dashboard',
        icon: LayoutGrid,
    },
    {
      href: '/employees',
      label: 'Employees',
      icon: Users,
    },
    {
      href: '/recruitment',
      label: 'Recruitment',
      icon: UserPlus,
    },
    {
      href: '/competencies',
      label: 'Competency',
      icon: Cloud,
    },
    {
      href: '/ai-suggestions',
      label: 'AI Suggestions',
      icon: Settings,
    },
];

const settingsNavItems: NavItem[] = [
    {
        href: '#',
        label: 'Settings',
        icon: Settings,
        items: [
            {
                href: '#',
                label: 'Competency',
                icon: Settings,
                items: [
                    { href: '/competencies', label: 'Competency List', icon: Settings },
                    { href: '/competencies', label: 'Competency Category', icon: Settings },
                    { href: '/competencies', label: 'Competency Model', icon: Settings },
                ],
            },
            {
                href: '#',
                label: 'Job Competency',
                icon: Settings,
                items: [
                    { href: '/competencies', label: 'Job Title', icon: Settings },
                    { href: '/competencies', label: 'Job Role', icon: Settings },
                    { href: '/competencies', label: 'Job Family', icon: Settings },
                ],
            },
            { href: '/ai-suggestions', label: 'AI Suggestions', icon: Settings },
            { href: '/competencies', label: 'Parameter', icon: Settings },
            { href: '/competencies', label: 'Position', icon: Settings },
        ],
    },
];


export default function SidebarNav() {
  const pathname = usePathname();

  const renderNavItems = (items: NavItem[]) => {
    return items.map((item) => {
      if (item.items) {
        return (
            <SidebarMenuItem key={item.label} asChild>
                <SidebarMenuSub>
                    <SidebarMenuSubButton
                        isActive={item.items.some(subItem => pathname.startsWith(subItem.href))}
                    >
                        <item.icon />
                        <span>{item.label}</span>
                    </SidebarMenuSubButton>
                    <SidebarMenuSubContent>
                        {renderNavItems(item.items)}
                    </SidebarMenuSubContent>
                </SidebarMenuSub>
            </SidebarMenuItem>
        );
      } else {
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith(item.href)}
              href={item.href}
            >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      }
    });
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarHeaderTitle>
          <BookCopy className="h-5 w-5" />
          <span>Competency Compass</span>
        </SidebarHeaderTitle>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>{renderNavItems(navItems)}</SidebarMenu>
        <Separator className="my-4" />
        <SidebarMenu>{renderNavItems(settingsNavItems)}</SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        {/* Footer content can go here */}
      </SidebarFooter>
    </Sidebar>
  );
}
