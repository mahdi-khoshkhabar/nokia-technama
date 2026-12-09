import { useState } from 'react';
import { drawShareCard, type ShareCardInput } from '@/lib/shareCard';

export function ShareCardButton({ input, filename }: { input: ShareCardInput; filename: string }) {
  const [busy, setBusy] = useState(false);

  const handle = async () => {
    setBusy(true);

    try {
      const blob = await drawShareCard(input);
      const file = new File([blob], `${filename}.png`, { type: 'image/png' });

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: input.title });
      } else {
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `${filename}.png`;
        anchor.click();
        URL.revokeObjectURL(url);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handle}
      disabled={busy}
      className="inline-flex items-center gap-2 rounded-pill border border-tn-cyan/70 px-5 py-2
                 text-sm text-tn-cyan transition hover:bg-tn-cyan/10 disabled:opacity-50
                 focus:outline-none focus-visible:ring-2 focus-visible:ring-tn-cyan"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
        <path d="M12 3v13m0-13l-4 4m4-4l4 4" />
      </svg>
      {busy ? 'در حال ساخت…' : 'کارت اشتراک‌گذاری'}
    </button>
  );
}
