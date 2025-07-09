"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  LineChart,
  BookOpen,
  CloudSun,
  Handshake,
  Sprout,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ModeToggle } from './mode-toggle';


export function MainSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/disease-diagnosis', label: 'Disease Diagnosis', icon: Sprout },
    { href: '/market-analysis', label: 'Market Analysis', icon: LineChart },
    { href: '/schemes', label: 'Scheme Navigator', icon: Handshake },
    { href: '/weather', label: 'Weather Alerts', icon: CloudSun },
    { href: '/learning', label: 'Learning Modules', icon: BookOpen },
  ];

  const checkActivePath = (path: string) => {
    if (path === '/') return pathname === path;
    return pathname.startsWith(path);
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-primary rounded-md">
            <Sprout className="w-7 h-7 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold font-headline">Kisan</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={checkActivePath(item.href)}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <div className="flex flex-col gap-4 p-2 group-data-[collapsible=icon]:p-1 group-data-[collapsible=icon]:justify-center">
        <ModeToggle />
      </div>
      <SidebarFooter>
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src="https://placehold.co/100x100.png" alt="User" data-ai-hint="farmer portrait" />
            <AvatarFallback>FN</AvatarFallback>
          </Avatar>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden duration-200 transition-opacity ease-linear">
            <span className="text-sm font-semibold text-foreground">Farmer Name</span>
            <span className="text-xs text-muted-foreground">View Profile</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
