import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="notFound">
      <p className="tag">404</p>
      <h1>Сторінку не знайдено</h1>
      <Link className="btnGold" href="/">На головну</Link>
    </section>
  );
}
