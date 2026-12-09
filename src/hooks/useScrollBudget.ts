import { useEffect, useState } from 'react';

export interface ScrollBudget {
  heroEnd: string;
  sceneEnd: string;
  gridCols: number;
  gridRows: number;
  staggerAmount: number;
}

const MOBILE: ScrollBudget = {
  heroEnd: '+=260%', sceneEnd: '+=90%',
  gridCols: 4, gridRows: 4, staggerAmount: 0.6,
};
const TABLET: ScrollBudget = {
  heroEnd: '+=380%', sceneEnd: '+=120%',
  gridCols: 6, gridRows: 4, staggerAmount: 0.9,
};
const DESKTOP: ScrollBudget = {
  heroEnd: '+=500%', sceneEnd: '+=150%',
  gridCols: 8, gridRows: 5, staggerAmount: 1.2,
};

export function useScrollBudget(): ScrollBudget {
  const [b, setB] = useState<ScrollBudget>(DESKTOP);
  useEffect(() => {
    const pick = () => {
      const w = window.innerWidth;
      setB(w < 600 ? MOBILE : w < 1024 ? TABLET : DESKTOP);
    };
    pick();
    window.addEventListener('resize', pick);
    return () => window.removeEventListener('resize', pick);
  }, []);
  return b;
}
