type Props = { name: string; logo?: string; size?: number; className?: string };

/** Product icon. Add `logo` in data/products.ts to replace the initial. */
export function ProductLogo({ name, logo, size = 40, className = '' }: Props) {
  const style = { width: size, height: size, borderRadius: Math.round(size * 0.26) };
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`plogo ${className}`} src={logo} alt="" width={size} height={size} style={style} loading="lazy" decoding="async" />;
  }
  return <span className={`plogo plogo--fallback ${className}`} style={{ ...style, fontSize: size * 0.45 }} aria-hidden="true">{name.charAt(0)}</span>;
}
