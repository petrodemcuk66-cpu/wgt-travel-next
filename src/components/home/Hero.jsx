import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="hero">
      <div className="heroBg" />
      <div className="heroShade" />
      <div className="heroContent">
        <p className="heroEyebrow">Premium Travel Agency</p>
        <h1>WGT</h1>
        <p className="heroSubtitle">Luxury Travel Experience — преміальні подорожі, авторські маршрути та персональний супровід.</p>
        <div className="heroActions">
          <Button href="#booking">Підібрати тур</Button>
          <Button href="#destinations" variant="text">Дивитись напрямки</Button>
        </div>
      </div>
      <div className="heroStats">
        <div><strong>12к+</strong><span>клієнтів</span></div>
        <div><strong>84+</strong><span>країни</span></div>
        <div><strong>9.8</strong><span>рейтинг</span></div>
      </div>
    </section>
  );
}
