import { stats } from '@/data/stats';

export default function Stats() {
  return <section className="statsStrip">{stats.map(([n, l]) => <div key={l}><strong>{n}</strong><span>{l}</span></div>)}</section>;
}
