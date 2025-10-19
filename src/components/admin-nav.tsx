'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Fingerprint,
  FileText,
  CreditCard,
  Shield,
  Settings,
  UserPlus,
  GitMerge,
  FileSearch
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/enrollments', label: 'Enrollments', icon: UserPlus },
  { href: '/forms', label: 'Registration Forms', icon: FileText },
  { href: '/persons', label: 'Persons', icon: Users },
  { href: '/deduplication', label: 'Deduplication', icon: GitMerge },
  { href: '/biometrics', label: 'Biometrics', icon: Fingerprint },
  { href: '/civil-registry', label: 'Civil Registry', icon: FileText },
  { href: '/card-issuance', label: 'Card Issuance', icon: CreditCard },
  { href: '/audit', label: 'Audit Logs', icon: FileSearch },
  { href: '/admin', label: 'Admin', icon: Shield },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 p-4">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
            )}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
