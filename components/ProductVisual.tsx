import { MediaSlot } from './MediaSlot';
import { SpinVisual } from './viz/SpinVisual';
import { SalesVisual } from './viz/SalesVisual';
import { TelegramVisual } from './viz/TelegramVisual';
import { FrameDropVisual } from './viz/FrameDropVisual';
import { StoreVisual } from './viz/StoreVisual';
import { LinkVisual } from './viz/LinkVisual';
import type { Product } from '@/data/products';

/**
 * Shows a real image/video when the product has one (set `media` in data/products.ts),
 * otherwise an animated illustration for that product.
 */
export function ProductVisual({ p, tone = 'light', compact = false }: { p: Product; tone?: 'light' | 'dark'; compact?: boolean }) {
  if (p.media?.video || p.media?.image) {
    return <MediaSlot alt={`${p.name} preview`} src={p.media.image} video={p.media.video} ratio={compact ? '16/10' : '4/3'} />;
  }
  const r = compact ? '16 / 10' : undefined;
  switch (p.id) {
    case 'spin-qube': return <SpinVisual tone={tone === 'light' ? 'dark' : 'light'} ratio={r} />;
    case 'sales-popup': return <SalesVisual tone={tone} ratio={r} />;
    case 'telegram-commerce': return <TelegramVisual tone={tone} ratio={r} />;
    case 'frame-drop': return <FrameDropVisual tone={tone} ratio={r} />;
    case 'kairo-e-commerce': return <StoreVisual tone={tone} ratio={r} />;
    case 'ecom-link': return <LinkVisual tone="dark" ratio={r} />;
    default: return <MediaSlot alt={`${p.name} preview`} ratio={compact ? '16/10' : '4/3'} />;
  }
}
