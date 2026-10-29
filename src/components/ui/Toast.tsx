'use client';

import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useErp } from '@/context/ErpContext';
import { cn } from '@/lib/utils';

export const Toast: React.FC = () => {
  const { toast } = useErp();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-500 shrink-0" />,
  };

  const borders = {
    success: 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100',
    error: 'border-rose-500/40 bg-rose-950/90 text-rose-100',
    warning: 'border-amber-500/40 bg-amber-950/90 text-amber-100',
    info: 'border-sky-500/40 bg-sky-950/90 text-sky-100',
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md w-full animate-in fade-in slide-in-from-bottom-4 duration-300 pointer-events-auto">
      <div
        className={cn(
          'flex items-center gap-3 p-4 rounded-xl border shadow-2xl backdrop-blur-md',
          borders[toast.type]
        )}
      >
        {icons[toast.type]}
        <div className="text-xs sm:text-sm font-medium flex-1">{toast.message}</div>
      </div>
    </div>
  );
};

