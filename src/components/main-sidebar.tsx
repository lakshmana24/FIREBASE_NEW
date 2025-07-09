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
import { useTranslations } from 'next-intl';
import { LanguageSwitcher } from './LanguageSwitcher';


export function MainSidebar() {
  const pathname = usePathname();
  const t = useTranslations('Sidebar');

  const menuItems = [
    { href: '/', label: t('dashboard'), icon: LayoutDashboard },
    { href: '/disease-diagnosis', label: t('diseaseDiagnosis'), icon: Sprout },
    { href: '/market-analysis', label: t('marketAnalysis'), icon: LineChart },
    { href: '/schemes', label: t('schemeNavigator'), icon: Handshake },
    { href: '/weather', label: t('weatherAlerts'), icon: CloudSun },
    { href: '/learning', label: t('learningModules'), icon: BookOpen },
  ];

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
                isActive={pathname === item.href}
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
        <div className="group-data-[collapsible=icon]:hidden">
          <LanguageSwitcher />
        </div>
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
            <span className="text-xs text-muted-foreground">{t('viewProfile')}</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
