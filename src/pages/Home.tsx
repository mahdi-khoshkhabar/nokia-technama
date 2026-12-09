import { HeroScene } from '@/components/hero/HeroScene';
import { Link } from 'react-router-dom';
import { eras } from '@/data/eras';
import { Card } from '@/components/ui/Card';
import { useReveal } from '@/hooks/useReveal';
import { toFa } from '@/utils/digits';

export default function Home() {
  const grid = useReveal<HTMLDivElement>({ selector: '[data-reveal]', stagger: 0.07 });

  return (
    <div>
      <HeroScene />

      <div className="mt-2 text-center">
        <Link to="/summary" className="mt-4 inline-block text-sm text-tn-muted-strong hover:text-tn-cyan">
          وقت نداری؟ خلاصه‌ی دو دقیقه‌ای ←
        </Link>
      </div>

      <section ref={grid} className="mt-10 grid gap-5 pb-16 md:grid-cols-2 lg:grid-cols-3">
        {eras.map((e) => (
          <Link key={e.id} to={`/chapter/${e.id}`} data-reveal>
            <Card>
              <div className="latin text-sm" style={{ color: e.palette.accent }}>
                {toFa(e.subtitle)}
              </div>
              <h3 className="mt-2 text-xl font-bold">{e.title}</h3>
              <span className="mt-4 inline-block text-sm text-tn-cyan">ورود به فصل ←</span>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
