import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { posts, getPost, formatDate, postPath, readMinutes, slugify } from '@/data/blog';
import { products } from '@/data/products';
import { productPath } from '@/data/catalog';
import { roadmapPath } from '@/data/roadmap';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PostCover } from '@/components/PostCover';
import { PostCard } from '@/components/PostCard';
import { ProductLogo } from '@/components/ProductLogo';
import { Toc } from '@/components/Toc';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: postPath(post) },
    openGraph: { type: 'article', title: post.title, description: post.excerpt, url: postPath(post), publishedTime: post.date, authors: [post.author] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const toc = post.blocks.filter((b) => b.t === 'h2').map((b) => ({ id: slugify((b as { text: string }).text), text: (b as { text: string }).text }));
  const product = products.find((p) => p.id === post.productIds[0]);
  const related = posts
    .filter((x) => x.slug !== post.slug)
    .sort((a, b) => Number(b.productIds.some((i) => post.productIds.includes(i))) - Number(a.productIds.some((i) => post.productIds.includes(i))) || Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'BlogPosting', headline: post.title, description: post.excerpt, datePublished: post.date, dateModified: post.date, author: { '@type': 'Organization', name: post.author }, publisher: { '@type': 'Organization', name: 'Qubtic' }, mainEntityOfPage: `${SITE_URL}${postPath(post)}` },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Blog', item: `${SITE_URL}/blog` },
            { '@type': 'ListItem', position: 2, name: post.title, item: `${SITE_URL}${postPath(post)}` },
          ] },
        ],
      }} />
      <section className="phero phero--left">
        <div className="wrap">
          <Breadcrumbs trail={[{ label: 'Blog', href: '/blog' }, { label: post.category }, { label: post.title }]} />
        </div>
      </section>

      <article className="section section--tight">
        <div className="wrap">
          <header className="post-head">
            <p className="post-card-meta">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="post-head-lead">{post.excerpt}</p>
            <p className="post-head-by">{post.author}<span aria-hidden="true"> · </span><time dateTime={post.date}>{formatDate(post.date)}</time><span aria-hidden="true"> · </span>{readMinutes(post)} min read</p>
          </header>
          <PostCover post={post} large />

          <div className="post-layout">
            <div className="prose">
              {post.blocks.map((b, i) => {
                if (b.t === 'h2') return <h2 key={i} id={slugify(b.text)}>{b.text}</h2>;
                if (b.t === 'p') return <p key={i}>{b.text}</p>;
                if (b.t === 'ul') return <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
                if (b.t === 'ol') return <ol key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ol>;
                return <aside key={i} className="note"><strong>{b.title}</strong><p>{b.text}</p></aside>;
              })}
            </div>
            <aside className="post-side">
              {toc.length > 1 && <Toc items={toc} />}
              {product && (
                <div className="side-card">
                  <ProductLogo name={product.name} logo={product.logo} size={48} />
                  <p className="side-card-name">{product.name}</p>
                  <p className="side-card-text">{product.tagline}</p>
                  <Link className="btn btn--dark btn--sm" href={productPath(product)}>See {product.name}</Link>
                  <Link className="side-card-link" href={roadmapPath(product)}>View roadmap <ArrowUpRight size={14} aria-hidden="true" /></Link>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>

      <section className="section section--tight" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="h3-like">Keep reading</h2>
          <div className="grid grid--3 blog-grid">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
