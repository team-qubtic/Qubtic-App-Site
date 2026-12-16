import Link from 'next/link';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Qubtic apps home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/qubtic-mark.png" alt="" width={34} height={34} />
      <span>Qubtic</span>
    </Link>
  );
}
