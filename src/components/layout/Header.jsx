'use client';
import { useEffect, useState } from 'react';
import { navigation } from '@/config/navigation';
import MobileMenu from './MobileMenu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <header className={scrolled ? 'header scrolled' : 'header'}>
        <a href="#" className="logo">W<em>G</em>T</a>
        <nav className="desktopNav">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a href="#booking" className="headerBtn">Підібрати тур</a>
        <button className="burger" onClick={() => setOpen(true)} aria-label="Відкрити меню"><span/><span/></button>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
