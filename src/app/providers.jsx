'use client';

import { useTheme } from '@/lib/theme';
import { useEffect, useState } from 'react';

export default function Providers({ children }) {
  const { mounted } = useTheme();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
