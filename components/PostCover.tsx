import { ProductLogo } from './ProductLogo';
import { products } from '@/data/products';
import type { Post } from '@/data/blog';

/** Generated cover. Set `image` on a post in data/blog.ts to use a real picture instead. */
export function PostCover({ post, large = false }: { post: Post; large?: boolean }) {
  const logos = post.productIds.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 2);
  return (
    <div className={`cover cover--${post.tone} ${large ? 'cover--lg' : ''}`} role="img" aria-label={`Cover for ${post.title}`}>
      {post.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="cover-img" src={post.image} alt="" loading="lazy" decoding="async" />
      ) : (
        <>
          <span className="cover-ring" aria-hidden="true" />
          <span className="cover-label">{post.category}</span>
          <span className="cover-logos">
            {logos.map((p) => p && <ProductLogo key={p.id} name={p.name} logo={p.logo} size={large ? 72 : 52} />)}
          </span>
        </>
      )}
    </div>
  );
}
