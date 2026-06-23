export default function Marquee() {
  const items = ['Мальдіви', 'Амальфі', 'Балі', 'Ісландія', 'Санторіні', 'Норвегія', 'Марокко', 'Японія'];
  return <div className="marquee"><div>{[...items, ...items].map((x, i) => <span key={i}>{x}</span>)}</div></div>;
}
