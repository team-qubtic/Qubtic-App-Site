type Props = { name: string; logo?: string; size?: number; className?: string };

/** Product icon. Add `logo` in data/products.ts to replace the initial. */
export function ProductLogo({ name, logo, size = 40, className = '' }: Props) {
  // Size is a CSS variable (--s, in px) so width, radius and letter size can be edited in styles/globals.css.
  const style = { '--s': size } as React.CSSProperties;
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`plogo ${className}`} src={logo} alt="" width={size} height={size} style={style} loading="lazy" decoding="async" />;
  }
  return <span className={`plogo plogo--fallback ${className}`} style={style} aria-hidden="true">{name.charAt(0)}</span>;
}
