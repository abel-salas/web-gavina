'use client';

import Link from 'next/link';
import type { Route } from 'next';
import { usePathname } from 'next/navigation';
import { cn } from '@/app/lib/cn';

export interface NavItem {
  href: string;
  label: string;
}

export function NavLinks({
  items,
  className,
  linkClassName,
  activeClassName,
  onNavigate,
}: {
  items: NavItem[];
  className?: string;
  linkClassName?: string;
  activeClassName?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname() || '/';
  const normalizedPath = pathname.replace(/\/$/, '') || '/';

  const isActive = (href: string) => {
    const base = href.replace(/\/$/, '') || '/';
    if (base === normalizedPath) return true;
    if (/^\/[a-z]{2}$/.test(base)) return false;
    return normalizedPath.startsWith(`${base}/`);
  };

  return (
    <ul className={className}>
      {items.map((item) => {
        const active = isActive(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href as Route}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(linkClassName, active && activeClassName)}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
