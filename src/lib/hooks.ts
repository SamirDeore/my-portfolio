import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  return reduced;
}

export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < breakpoint;
  });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, [breakpoint]);

  return isMobile;
}

export function useTabVisible(): boolean {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return !document.hidden;
  });

  useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return visible;
}

export function useHasFinePointer(): boolean {
  const [fine, setFine] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(pointer: fine)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = (e: MediaQueryListEvent) => setFine(e.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  return fine;
}

export interface ExperienceDuration {
  years: number;
  months: number;
  shortLabel: string;
  longLabel: string;
}

/* Dynamically calculates total experience from March 2025 (month index 2)
   so both the hero summary and metric tile stay automatically up to date. */
export function getExperienceDuration(startYear = 2025, startMonth = 2): ExperienceDuration {
  const now = new Date();
  const totalMonths = Math.max(0, (now.getFullYear() - startYear) * 12 + (now.getMonth() - startMonth));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const shortParts: string[] = [];
  const longParts: string[] = [];

  if (years > 0) {
    shortParts.push(`${years} ${years === 1 ? 'yr' : 'yrs'}`);
    longParts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  }
  if (months > 0 || years === 0) {
    shortParts.push(`${months} ${months === 1 ? 'mo' : 'mos'}`);
    longParts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  }

  return {
    years,
    months,
    shortLabel: shortParts.join(' '),
    longLabel: longParts.join(' '),
  };
}
