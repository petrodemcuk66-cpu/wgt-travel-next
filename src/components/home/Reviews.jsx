import { reviews } from '@/data/reviews';
import Reveal from '@/components/ui/Reveal';

export default function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <p className="tag">Відгуки клієнтів</p>
      <h2 className="displayTitle light">Що кажуть<br/><em>наші мандрівники</em></h2>
      <div className="reviewsGrid">
        {reviews.map((r) => (
          <Reveal key={r.name} className="reviewCard">
            <span className="reviewDest">{r.dest}</span>
            <div className="stars">★★★★★</div>
            <p>“{r.text}”</p>
            <div className="reviewer"><b>{r.av}</b><div><strong>{r.name}</strong><small>{r.trip}</small></div></div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
