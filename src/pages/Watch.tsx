import { Link } from 'react-router-dom';
import { videoChapters, videoMeta } from '@/data/videoChapters';
import { eraById } from '@/data/eras';
import { Button } from '@/components/ui/Button';
import { toFa } from '@/utils/digits';

export default function Watch() {
  const live = !videoMeta.isPlaceholder && videoMeta.videoUrl;

  return (
    <section className="py-10">
      <div className="chapter-rule mb-4" />
      <h1 className="text-4xl font-extrabold">مستند نوکیا</h1>
      <p className="mt-3 max-w-2xl text-tn-muted">
        این سایت، همراهِ تعاملیِ مستند «نوکیا: از کاغذ تا شبکه» از تک‌نماست.
        هر فصل مستند، یک فصل در این سایت دارد با جزئیات، منبع و نمودار بیشتر.
      </p>

      {/* پخش‌کننده یا بنر به‌زودی */}
      {live ? (
        <div className="mt-6 aspect-video w-full overflow-hidden rounded-card border border-tn-line">
          <iframe
            className="h-full w-full"
            src={toEmbed(videoMeta.videoUrl!)}
            title="مستند نوکیا — تک‌نما"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-4 rounded-card border border-dashed
                        border-tn-line bg-tn-panel/50 p-10 text-center">
          <p className="text-lg text-tn-text">مستند هنوز منتشر نشده است.</p>
          <p className="text-sm text-tn-muted">
            تا انتشار، می‌توانید کل روایت را همین‌جا در سایت بخوانید.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={videoMeta.channelUrl} variant="watch">دنبال‌کردن کانال تک‌نما</Button>
            <Button to="/chapter/paper">شروع از فصل اول</Button>
          </div>
        </div>
      )}

      {/* فهرست فصل‌ها */}
      <h2 className="mt-12 mb-4 text-2xl font-bold">فصل‌ها</h2>
      <ul className="space-y-3">
        {videoChapters.map((vc) => {
          const era = eraById(vc.era);
          return (
            <li key={vc.id}>
              <Link to={`/chapter/${vc.era}`}
                className="flex items-center justify-between rounded-card border border-tn-line
                           bg-tn-panel p-4 transition hover:border-tn-cyan/40">
                <span className="flex items-center gap-3">
                  <span className="latin text-sm" style={{ color: era.palette.accent }}>
                    {toFa(vc.order)}
                  </span>
                  <span className="font-bold">{vc.title}</span>
                </span>
                <span className="latin text-sm text-tn-muted">
                  {videoMeta.isPlaceholder ? 'به‌زودی' : `${toFa(vc.start)}`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function toEmbed(url: string): string {
  // تبدیل لینک watch?v=... یا youtu.be/... به embed
  const m = url.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : url;
}
