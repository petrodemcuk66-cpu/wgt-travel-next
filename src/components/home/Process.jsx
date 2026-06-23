import { processSteps } from '@/data/process';
import Reveal from '@/components/ui/Reveal';

export default function Process() {
  return (
    <section className="section process" id="process">
      <p className="tag">Як це працює</p>
      <h2 className="displayTitle light">Чотири кроки до<br/><em>вашої подорожі</em></h2>
      <div className="processGrid">
        {processSteps.map((s) => (
          <Reveal key={s.n} className="stepCard">
            <span>{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
