import Button from '@/components/ui/Button';
import { siteConfig } from '@/config/site';

export default function CTA() {
  return (
    <section className="cta">
      <div className="ctaBg" />
      <div className="ctaContent">
        <p className="tag">Готові до пригоди?</p>
        <h2 className="displayTitle light">Ваша найкраща<br/><em>подорож чекає</em></h2>
        <p>Залиште заявку — підберемо ідеальний тур, маршрут, готель і формат відпочинку.</p>
        <div className="ctaActions"><Button href="#booking">Забронювати зараз</Button><a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></div>
      </div>
    </section>
  );
}
