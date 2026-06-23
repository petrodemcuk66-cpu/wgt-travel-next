import Link from 'next/link';

export default function Page() {
  const title = 'Destinations';
  return (
    <main className="notFound">
      <div>
        <p className="tag">WGT Travel</p>
        <h1>{title}</h1>
        <Link className="btnGold" href="/">Назад на головну</Link>
      </div>
    </main>
  );
}
