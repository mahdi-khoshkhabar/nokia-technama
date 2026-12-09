import { toFa } from '@/utils/digits';

export interface ShareCardInput {
  kicker: string;
  title: string;
  subtitle: string;
  accent: string;
  stat?: { value: string; label: string };
}

const W = 1200;
const H = 630;

const FONT_PRIMARY = '"Vazirmatn Variable"';
const FONT_STACK_READY =
  '"Vazirmatn Variable", Vazirmatn, Tahoma, "Noto Naskh Arabic", "Noto Sans Arabic", Arial, sans-serif';
const FONT_STACK_FALLBACK =
  'Tahoma, "Noto Naskh Arabic", "Noto Sans Arabic", Arial, sans-serif';

async function getPersianFontStack(): Promise<string> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return FONT_STACK_FALLBACK;
  }

  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 2000)),
    ]);

    await Promise.allSettled([
      document.fonts.load(`400 30px ${FONT_PRIMARY}`, 'نوکیا'),
      document.fonts.load(`800 36px ${FONT_PRIMARY}`, 'تک‌نما'),
      document.fonts.load(`900 64px ${FONT_PRIMARY}`, 'نوکیا از کاغذ تا شبکه'),
    ]);

    const primaryReady =
      document.fonts.check(`400 30px ${FONT_PRIMARY}`, 'نوکیا') ||
      document.fonts.check('400 30px Vazirmatn', 'نوکیا');

    return primaryReady ? FONT_STACK_READY : FONT_STACK_FALLBACK;
  } catch {
    return FONT_STACK_FALLBACK;
  }
}

function font(weight: number, size: number, stack: string) {
  return `${weight} ${size}px ${stack}`;
}

export async function drawShareCard(input: ShareCardInput): Promise<Blob> {
  const fontStack = await getPersianFontStack();

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is not available.');

  ctx.fillStyle = '#0B1229';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let x = 40; x < W; x += 40) {
    for (let y = 40; y < H; y += 40) {
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const glow = ctx.createRadialGradient(W * 0.8, H * 0.3, 0, W * 0.8, H * 0.3, 520);
  glow.addColorStop(0, input.accent + '44');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#FBBF24';
  ctx.fillRect(W - 90, 90, 48, 5);

  ctx.textAlign = 'right';
  ctx.direction = 'rtl';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = input.accent;
  ctx.font = font(600, 30, fontStack);
  ctx.fillText(input.kicker, W - 90, 150);

  ctx.fillStyle = '#F5F7FB';
  ctx.font = font(900, 64, fontStack);
  wrapText(ctx, input.title, W - 90, 230, W - 180, 76);

  ctx.fillStyle = '#B8C0D4';
  ctx.font = font(400, 30, fontStack);
  wrapText(ctx, input.subtitle, W - 90, 400, W - 400, 44);

  if (input.stat) {
    ctx.direction = 'rtl';
    ctx.textAlign = 'left';

    ctx.fillStyle = input.accent;
    ctx.font = font(900, 78, fontStack);
    ctx.fillText(toFa(input.stat.value), 90, 400);

    ctx.fillStyle = '#B8C0D4';
    ctx.font = font(400, 26, fontStack);
    ctx.fillText(input.stat.label, 90, 440);
  }

  ctx.direction = 'rtl';
  ctx.textAlign = 'right';
  drawPlayIcon(ctx, W - 90, H - 70, input.accent);

  ctx.fillStyle = '#F5F7FB';
  ctx.font = font(800, 36, fontStack);
  ctx.fillText('تک‌نما', W - 135, H - 58);

  ctx.direction = 'ltr';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#B8C0D4';
  ctx.font = font(400, 22, fontStack);
  ctx.fillText('@TechNamaFA', 90, H - 58);

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((value) => {
      if (value) resolve(value);
      else reject(new Error('Failed to export share card as PNG.'));
    }, 'image/png');
  });

  return blob;
}

function drawPlayIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, color: string) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.arc(cx, cy, 20, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy - 9);
  ctx.lineTo(cx + 10, cy);
  ctx.lineTo(cx - 6, cy + 9);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(/\s+/).filter(Boolean);
  let line = '';
  let yy = y;

  for (const word of words) {
    const test = line ? `${line} ${word}` : word;

    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lineHeight;
    } else {
      line = test;
    }
  }

  if (line) ctx.fillText(line, x, yy);
}
