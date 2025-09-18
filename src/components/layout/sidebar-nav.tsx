'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AreaChart,
  BookCopy,
  LayoutDashboard,
  Leaf,
  Users,
  Wand2,
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/employees', icon: Users, label: 'Employees' },
  { 
    isMenu: true,
    icon: BookCopy, 
    label: 'Competency',
    subItems: [
      { 
        label: 'Settings',
        isSubMenu: true,
        subSubItems: [
          {
              label: 'Competency',
              subSubItems: [
                  { href: '/competencies', label: 'Competency List'},
                  { href: '/competencies', label: 'Competency Category'},
                  { href: '/competencies', label: 'Competency Model'},
              ]
          },
          {
              label: 'Job Competency',
              subSubItems: [
                  { href: '/competencies', label: 'Job Title'},
                  { href: '/competencies', label: 'Job Role'},
                  { href: '/competencies', label: 'Job Family'},
              ]
          },
          { href: '/competencies', label: 'Parameter' },
          { href: '/competencies', label: 'Position' },
        ]
      },
    ]
  },
  { href: '/reports', icon: AreaChart, label: 'Reports' },
  { href: '/ai-suggestions', icon: Wand2, label: 'AI Suggestions' },
];

export default function SidebarNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="shrink-0" asChild>
            <Link href="/dashboard">
              <Leaf className="h-5 w-5 text-primary" />
            </Link>
          </Button>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Competency Compass
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item, index) => (
            <SidebarMenuItem key={index}>
              {'isMenu' in item ? (
                 <Collapsible>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton className='justify-between w-full group'>
                           <div className="flex items-center gap-2">
                             <item.icon />
                             <span>{item.label}</span>
                           </div>
                           <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <SidebarMenuSub className="mx-3.5 mt-1 border-l border-sidebar-border pl-3">
                             {item.subItems?.map((subItem, subIndex) => (
                                <SidebarMenuSubItem key={subIndex}>
                                    {'subSubItems' in subItem ? (
                                        <Collapsible>
                                            <CollapsibleTrigger asChild>
                                                <SidebarMenuSubButton className="justify-between w-full group">
                                                  <div className="flex items-center gap-2">
                                                    <span>{subItem.label}</span>
                                                  </div>
                                                  <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
                                                </SidebarMenuSubButton>
                                            </CollapsibleTrigger>
                                            <CollapsibleContent>
                                                <SidebarMenuSub className="pl-4">
                                                    {subItem.subSubItems?.map((subSubItem, subSubIndex) => (
                                                         'subSubItems' in subSubItem ? (
                                                            <Collapsible key={subSubIndex}>
                                                                <CollapsibleTrigger asChild>
                                                                    <SidebarMenuSubButton className="justify-between w-full group">
                                                                        <div className="flex items-center gap-2">
                                                                          <span>{subSubItem.label}</span>
                                                                        </div>
                                                                        <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-90" />
                                                                    </SidebarMenuSubButton>
                                                                </CollapsibleTrigger>
                                                                <CollapsibleContent>
                                                                    <SidebarMenuSub className="pl-4">
                                                                        {subSubItem.subSubItems?.map((deepSubItem, deepSubIndex) => (
                                                                            <SidebarMenuSubItem key={deepSubIndex}>
                                                                                <SidebarMenuSubButton asChild isActive={pathname.startsWith(deepSubItem.href)} href={deepSubItem.href}>
                                                                                    <Link href={deepSubItem.href}>{deepSubItem.label}</Link>
                                                                                </SidebarMenuSubButton>
                                                                            </SidebarMenuSubItem>
                                                                        ))}
                                                                    </SidebarMenuSub>
                                                                </CollapsibleContent>
                                                            </Collapsible>
                                                        ) : (
                                                            <SidebarMenuSubItem key={subSubIndex}>
                                                                <SidebarMenuSubButton asChild isActive={pathname.startsWith(subSubItem.href)} href={subSubItem.href}>
                                                                    <Link href={subSubItem.href}>{subSubItem.label}</Link>
                                                                </SidebarMenuSubButton>
                                                            </SidebarMenuSubItem>
                                                        )
                                                    ))}
                                                </SidebarMenuSub>
                                            </CollapsibleContent>
                                        </Collapsible>
                                    ) : (
                                        <SidebarMenuSubButton asChild isActive={pathname.startsWith(subItem.href)} href={subItem.href}>
                                            <Link href={subItem.href}>{subItem.label}</Link>
                                        </SidebarMenuSubButton>
                                    )}
                                </SidebarMenuSubItem>
                             ))}
                        </SidebarMenuSub>
                    </CollapsibleContent>
                 </Collapsible>
              ) : (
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
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         {/* Can add user profile or settings link here */}
      </SidebarFooter>
    </Sidebar>
  );
}
