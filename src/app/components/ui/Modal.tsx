'use client';

import { useId, useRef, type ReactNode } from 'react';
import { cn } from '@/app/lib/cn';
import { useBodyScrollLock, useFocusTrap } from '../hooks/useModal';
import { Icon } from './Icon';

export function Modal({
  open,
  onClose,
  title,
  children,
  className,
  closeLabel = 'Cerrar',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  className?: string;
  closeLabel?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useFocusTrap(open, panelRef, onClose);
  useBodyScrollLock(open);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-sea-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'relative z-10 max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-card bg-cream-50 p-6 text-sea-900 shadow-soft sm:p-8',
          className
        )}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-display text-2xl text-sea-900 sm:text-3xl">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="-mr-2 -mt-2 rounded-full p-2 text-sea-600 transition-colors hover:bg-sea-900/10 hover:text-sea-900"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
