import type { ReactNode } from 'react';
import { cn } from '@/app/lib/cn';

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('container-page', className)}>{children}</div>;
}
