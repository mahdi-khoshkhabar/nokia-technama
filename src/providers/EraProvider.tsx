import { createContext, useContext, useRef, useState } from 'react';
import { eraById } from '@/data/eras';
import type { Era } from '@/data/types';

type EraCtx = { current: Era['id']; setEra: (id: Era['id']) => void };
const Ctx = createContext<EraCtx>({ current: 'paper', setEra: () => {} });
export const useEra = () => useContext(Ctx);

export function EraProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Era['id']>('paper');
  const last = useRef<string>('');

  const setEra = (id: Era['id']) => {
    if (last.current === id) return;
    last.current = id;
    setCurrent(id);
    const { palette } = eraById(id);
    const root = document.documentElement;
    root.style.setProperty('--era-base', palette.base);
    root.style.setProperty('--era-accent', palette.accent);
  };

  return <Ctx.Provider value={{ current, setEra }}>{children}</Ctx.Provider>;
}
