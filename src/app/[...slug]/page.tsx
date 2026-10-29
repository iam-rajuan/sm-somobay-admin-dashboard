'use client';

import React, { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useErp } from '@/context/ErpContext';
import MasterRouterPage from '@/app/page';

export default function CatchAllRoutePage() {
  const pathname = usePathname();
  const { currentRoute, navigateTo } = useErp();

  useEffect(() => {
    if (pathname && pathname !== currentRoute) {
      navigateTo(pathname);
    }
  }, [pathname, currentRoute, navigateTo]);

  return <MasterRouterPage />;
}

