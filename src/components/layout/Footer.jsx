import { siteConfig } from '@/config/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerGrid">
        <div>
          <a href="#" className="footerLogo">W<em>G</em>T</a>
          <p>Ліцензований туроператор з 2011 року. Преміальні маршрути, персональний супровід та подорожі без зайвих турбот.</p>
          <div className="socials"><a>in</a><a>fb</a><a>ig</a><a>yt</a></div>
        </div>
        <div><h5>Напрямки</h5><a>Європа</a><a>Азія</a><a>Африка</a><a>Океанія</a></div>
        <div><h5>Послуги</h5><a>Пакетні тури</a><a>VIP Concierge</a><a>Круїзи</a><a>Страхування</a></div>
        <div><h5>Контакти</h5><strong>{siteConfig.phone}</strong><p>{siteConfig.email}<br/>{siteConfig.address}<br/>Пн–Пт: 9:00–20:00</p></div>
      </div>
      <div className="footerBottom"><span>© 2026 World Guide Travel Agency</span><span>Luxury Travel Experience</span></div>
    </footer>
  );
}
