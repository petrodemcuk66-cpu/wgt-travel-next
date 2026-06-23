export default function Button({ href = '#booking', children, variant = 'gold' }) {
  return <a href={href} className={variant === 'text' ? 'btnText' : 'btnGold'}>{children}</a>;
}
