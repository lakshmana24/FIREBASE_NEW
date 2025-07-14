import {
  LayoutDashboard,
  LineChart,
  BookOpen,
  CloudSun,
  Handshake,
  Sprout,
} from 'lucide-react';
import type { LucideIcon } from "lucide-react";

export type MenuItem = {
    href: string;
    label: string;
    icon: LucideIcon;
};

export const menuItems: MenuItem[] = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/disease-diagnosis', label: 'Diagnosis', icon: Sprout },
    { href: '/market-analysis', label: 'Market', icon: LineChart },
    { href: '/schemes', label: 'Schemes', icon: Handshake },
    { href: '/learning', label: 'Learn', icon: BookOpen },
];
