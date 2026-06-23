import { navigation } from '@/config/navigation';

export default function MobileMenu({ open, onClose }) {
  return (
    <div className={open ? 'mobileMenu open' : 'mobileMenu'}>
      <div className="mobileMenuTop">
        <a href="#" className="logo">W<em>G</em>T</a>
        <button onClick={onClose}>Закрити</button>
      </div>
      <div className="mobileLinks">
        {navigation.map((item) => <a onClick={onClose} key={item.href} href={item.href}>{item.label}</a>)}
      </div>
    </div>
  );
}
