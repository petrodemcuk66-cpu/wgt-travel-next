'use client';
import { useState } from 'react';

export default function BookingForm() {
  const [status, setStatus] = useState('idle');
  async function submit(e) {
    e.preventDefault();
    setStatus('loading');
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch('/api/booking', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) e.currentTarget.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="section booking" id="booking">
      <div className="bookingHead">
        <p className="tag center">Замовити тур</p>
        <h2 className="displayTitle">Розпочніть свою<br/><em>подорож сьогодні</em></h2>
        <p>Заповніть форму — менеджер звʼяжеться з вами протягом 2 годин.</p>
      </div>
      <form className="bookingForm" onSubmit={submit}>
        <div className="formRow"><Field name="name" label="Ваше імʼя" placeholder="Імʼя та прізвище"/><Field name="phone" label="Телефон" placeholder="+38 (___) ___-__-__"/></div>
        <div className="formRow"><Field name="email" label="Email" placeholder="email@example.com"/><Field name="city" label="Місто вильоту" placeholder="Київ, Львів, Варшава..."/></div>
        <div className="formRow three"><Field name="destination" label="Напрямок" placeholder="Країна або місто"/><Field name="dates" label="Орієнтовні дати" placeholder="Липень — Серпень"/><Field name="people" label="Кількість осіб" placeholder="2 особи"/></div>
        <div className="formRow"><Field name="budget" label="Бюджет" placeholder="€1000 — €2000"/><Field name="type" label="Тип відпочинку" placeholder="Пляжний / VIP / сімейний"/></div>
        <label className="field full"><span>Побажання</span><textarea name="message" rows="4" placeholder="Розкажіть про вашу мрію — ми підберемо ідеальний варіант..." /></label>
        <div className="submitRow"><button disabled={status === 'loading'}>{status === 'loading' ? 'Надсилання...' : 'Надіслати заявку'}</button><p>{status === 'success' ? 'Заявку відправлено' : status === 'error' ? 'Помилка відправки' : 'Безкоштовна консультація · Без зобовʼязань'}</p></div>
      </form>
    </section>
  );
}

function Field({ name, label, placeholder }) {
  return <label className="field"><span>{label}</span><input name={name} placeholder={placeholder} /></label>;
}
