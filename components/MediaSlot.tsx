import { PLACEHOLDER } from '@/lib/site';

type Props = {
  alt: string;
  /** Optional: drop a real video path here later (e.g. /videos/spin-qube.mp4). */
  video?: string;
  /** Optional: drop a real image path here later. Falls back to the shared placeholder. */
  src?: string;
  ratio?: '16/10' | '4/3' | '1/1' | '16/9';
  priority?: boolean;
  className?: string;
};

export function MediaSlot({ alt, video, src, ratio = '16/10', priority, className = '' }: Props) {
  const poster = src ?? PLACEHOLDER;
  return (
    <div className={`media-slot ${className}`} style={{ aspectRatio: ratio }}>
      {video ? (
        <video src={video} poster={poster} muted loop playsInline autoPlay preload="metadata" aria-label={alt} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt={alt} width={1600} height={1000} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      )}
    </div>
  );
}
