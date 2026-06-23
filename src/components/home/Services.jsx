import { services } from '@/data/services';
import SectionTitle from '@/components/ui/SectionTitle';
import Reveal from '@/components/ui/Reveal';

export default function Services() {
  return (
    <section className="section cream" id="services">
      <SectionTitle tag="Що ми пропонуємо" title={'Повний спектр<br/><em>преміум послуг</em>'} text="Від першого дзвінка до щасливого повернення — ми поруч на кожному кроці." />
      <div className="servicesGrid">
        {services.map((item, i) => (
          <Reveal key={item.title} className="serviceCard">
            <span className="serviceNum">{String(i + 1).padStart(2, '0')}</span>
            <b>{item.icon}</b>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
