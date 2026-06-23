import { destinations } from '@/data/destinations';
import SectionTitle from '@/components/ui/SectionTitle';
import Reveal from '@/components/ui/Reveal';

export default function Destinations() {
  return (
    <section className="section dark" id="destinations">
      <SectionTitle light tag="Популярні напрямки" title={'Куди <em>вирушимо</em>?'} text="Понад 80 країн. Кожен маршрут — унікальний, продуманий і створений під ваш стиль життя." />
      <div className="destGrid">
        {destinations.map((item) => (
          <Reveal key={item.slug} className="destCard">
            <div className="destImage" style={{ backgroundImage: `url(${item.image})` }} />
            <div className="destOverlay" />
            <span className="destArrow">↗</span>
            <div className="destInfo">
              <p>{item.region}</p>
              <h3>{item.name}</h3>
              <span>від <strong>{item.price}</strong> / {item.nights}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
