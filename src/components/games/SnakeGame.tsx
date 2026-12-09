import { useCallback, useEffect, useReducer, useRef } from 'react';
import { useMotion } from '@/providers/MotionProvider';
import { toFa } from '@/utils/digits';

const COLS = 14;
const ROWS = 8;
const TICK_MS = 260;          // کند و نوستالژیک
const SPEEDUP = 6;            // هر خوراک این مقدار ms سریع‌تر
const MIN_TICK = 120;

type Cell = [number, number];
type Dir = 'up' | 'down' | 'left' | 'right';
type Status = 'idle' | 'playing' | 'over';

interface State {
  snake: Cell[];
  dir: Dir;
  queuedDir: Dir;
  food: Cell;
  status: Status;
  score: number;
  best: number;
}

const START: Cell[] = [[6, 4], [5, 4], [4, 4]]; // مختصات بازی چپ‌مبناست؛ کانتینر رندر dir=ltr دارد تا با صفحه‌ی RTL برعکس نشود

function randFood(snake: Cell[]): Cell {
  let c: Cell;
  do {
    c = [Math.floor(Math.random() * COLS), Math.floor(Math.random() * ROWS)];
  } while (snake.some(([x, y]) => x === c[0] && y === c[1]));
  return c;
}

function eq(a: Cell, b: Cell) { return a[0] === b[0] && a[1] === b[1]; }

const OPPOSITE: Record<Dir, Dir> = { up: 'down', down: 'up', left: 'right', right: 'left' };
const DELTA: Record<Dir, Cell> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

type Action =
  | { t: 'start' }
  | { t: 'turn'; dir: Dir }
  | { t: 'tick' }
  | { t: 'reset' };

function reducer(s: State, a: Action): State {
  switch (a.t) {
    case 'start':
      return { ...s, status: 'playing', snake: START, dir: 'right', queuedDir: 'right', food: randFood(START), score: 0 };
    case 'turn':
      if (s.status !== 'playing') return s;
      if (a.dir === OPPOSITE[s.dir]) return s;   // برگشت ۱۸۰ درجه ممنوع
      return { ...s, queuedDir: a.dir };
    case 'tick': {
      if (s.status !== 'playing') return s;
      const dir = s.queuedDir;
      const [dx, dy] = DELTA[dir];
      const head: Cell = [s.snake[0][0] + dx, s.snake[0][1] + dy];

      // برخورد با دیوار یا بدن
      const hitsWall = head[0] < 0 || head[0] >= COLS || head[1] < 0 || head[1] >= ROWS;
      const hitsSelf = s.snake.some((c) => eq(c, head));
      if (hitsWall || hitsSelf) {
        return { ...s, status: 'over', best: Math.max(s.best, s.score) };
      }

      const ate = eq(head, s.food);
      const snake = [head, ...s.snake];
      if (!ate) snake.pop();

      return {
        ...s, dir, snake,
        food: ate ? randFood(snake) : s.food,
        score: ate ? s.score + 1 : s.score,
      };
    }
    case 'reset':
      return { ...s, status: 'idle', snake: START, score: 0 };
  }
}

export function SnakeGame() {
  const { reduced } = useMotion();
  const [s, dispatch] = useReducer(reducer, {
    snake: START, dir: 'right', queuedDir: 'right',
    food: [10, 4], status: 'idle', score: 0, best: 0,
  });
  const raf = useRef<number>(0);
  const last = useRef<number>(0);

  // حلقه‌ی بازی با سرعت فزاینده
  useEffect(() => {
    if (s.status !== 'playing') return;
    const tick = TICK_MS - Math.min(s.score * SPEEDUP, TICK_MS - MIN_TICK);
    const loop = (ts: number) => {
      if (ts - last.current >= tick) { last.current = ts; dispatch({ t: 'tick' }); }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [s.status, s.score]);

  // کنترل صفحه‌کلید
  const onKey = useCallback((e: KeyboardEvent) => {
    const map: Record<string, Dir> = {
      ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
      w: 'up', s: 'down', a: 'left', d: 'right',
    };
    if (map[e.key]) { e.preventDefault(); dispatch({ t: 'turn', dir: map[e.key] }); }
    if (e.key === 'Enter' && s.status !== 'playing') dispatch({ t: 'start' });
  }, [s.status]);

  useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKey]);

  // رنگ‌های مونوکروم فصل ۴ (عصر طلایی)
  const ON = '#9BD84E';
  const OFF = 'rgba(155,216,78,0.09)';

  return (
    <div className="my-16 rounded-card border border-tn-line bg-[#0B1D0F] p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold" style={{ color: ON }}>Snake</h3>
          <p className="text-xs text-tn-muted-strong">همان بازی روی صفحه‌ی مونوکروم</p>
        </div>
        <div className="text-left">
          <div className="latin text-sm" style={{ color: ON }}>امتیاز: {toFa(s.score)}</div>
          <div className="latin text-xs text-tn-muted-strong">بهترین: {toFa(s.best)}</div>
        </div>
      </div>

      {/* صفحه‌ی پیکسلی — dir=ltr ضروری است: در صفحه‌ی RTL، گرید CSS ستون‌ها را
          راست‌به‌چپ می‌چیند و جهت‌های بازی روی صفحه برعکس دیده می‌شوند */}
      <div
        dir="ltr"
        role="application"
        aria-label="بازی Snake. با کلیدهای جهت‌دار بازی کنید."
        className="mx-auto grid gap-[3px] rounded-lg p-3"
        style={{
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          background: '#0B1D0F',
          maxWidth: 520,
          boxShadow: `inset 0 0 0 2px ${OFF}`,
        }}
      >
        {Array.from({ length: COLS * ROWS }).map((_, i) => {
          const x = i % COLS, y = Math.floor(i / COLS);
          const isSnake = s.snake.some((c) => eq(c, [x, y]));
          const isHead = eq(s.snake[0], [x, y]);
          const isFood = eq(s.food, [x, y]);
          const on = isSnake || isFood;
          return (
            <div key={i}
              className="aspect-square rounded-[2px]"
              style={{
                background: on ? ON : OFF,
                opacity: isFood ? (reduced ? 1 : 0.6) : 1,
                boxShadow: isHead ? `0 0 6px ${ON}` : undefined,
                animation: isFood && !reduced ? 'snakeBlink 0.8s steps(2) infinite' : undefined,
              }}
            />
          );
        })}
      </div>

      {/* کنترل لمسی — اینجا هم ltr تا دکمه‌ی چپ چپ و راست راست بنشیند */}
      <div dir="ltr" className="mx-auto mt-5 grid max-w-[200px] grid-cols-3 gap-2 md:hidden">
        <span />
        <PadBtn label="بالا" onClick={() => dispatch({ t: 'turn', dir: 'up' })}>↑</PadBtn>
        <span />
        <PadBtn label="چپ" onClick={() => dispatch({ t: 'turn', dir: 'left' })}>←</PadBtn>
        <PadBtn label="پایین" onClick={() => dispatch({ t: 'turn', dir: 'down' })}>↓</PadBtn>
        <PadBtn label="راست" onClick={() => dispatch({ t: 'turn', dir: 'right' })}>→</PadBtn>
      </div>

      {/* وضعیت و دکمه */}
      <div className="mt-5 text-center">
        {s.status === 'idle' && (
          <button onClick={() => dispatch({ t: 'start' })}
            className="rounded-pill px-6 py-2.5 font-bold"
            style={{ background: ON, color: '#0B1D0F' }}>
            شروع بازی
          </button>
        )}
        {s.status === 'over' && (
          <div>
            <p className="mb-3" style={{ color: ON }}>باختی! امتیاز: {toFa(s.score)}</p>
            <button onClick={() => dispatch({ t: 'start' })}
              className="rounded-pill px-6 py-2.5 font-bold"
              style={{ background: ON, color: '#0B1D0F' }}>
              دوباره
            </button>
          </div>
        )}
        {s.status === 'playing' && (
          <p className="text-xs text-tn-muted-strong">
            با کلیدهای جهت‌دار یا WASD بازی کنید
          </p>
        )}
      </div>
    </div>
  );
}

function PadBtn({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label={label}
      className="aspect-square rounded-lg border text-lg"
      style={{ borderColor: 'rgba(155,216,78,0.3)', color: '#9BD84E' }}>
      {children}
    </button>
  );
}
