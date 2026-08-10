import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { tools } from '@tools/index';
import { recordToolVisit } from '@utils/toolVisits';

export default function ToolVisitTracker() {
  const { pathname } = useLocation();
  const previousPathname = useRef<string>();

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;

    const normalizedPath = pathname.replace(/^\//, '').replace(/\/$/, '');
    if (tools.some((tool) => tool.path === normalizedPath)) {
      recordToolVisit(normalizedPath);
    }
  }, [pathname]);

  return null;
}
