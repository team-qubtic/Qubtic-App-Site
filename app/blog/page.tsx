import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { posts, formatDate, postPath, readMinutes } from '@/data/blog';
import { BlogList } from '@/components/BlogList';
import { PostCover } from '@/components/PostCover';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Blog: Guides for Framer and Wix Stores',
  description: 'Practical guides on collecting emails, running sales, selling from Framer and launching pages faster, written by the team behind Frame Drop, Telegram Commerce, Spin Qube and Sales Popup.',
  alternates: { canonical: '/blog' },
  openGraph: { title: 'Qubtic Blog: Guides for Framer and Wix Stores', description: 'How-to guides for lead capture, sale banners, Framer commerce and faster page builds.', url: '/blog' },
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Blog', name: 'Qubtic Blog', url: `${SITE_URL}/blog`, blogPost: sorted.map((p) => ({ '@type': 'BlogPosting', headline: p.title, datePublished: p.date, url: `${SITE_URL}${postPath(p)}` })) },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
          ] },
        ],
      }} />
      <section className="phero" aria-labelledby="blog-title">
        <div className="hero-glow" aria-hidden="true" />
        <div className="wrap">
          <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
          <h1 id="blog-title">Guides for selling and growing on Framer and Wix</h1>
          <p>Short, practical articles from the team that builds the plugins, apps and templates. No filler, just what to set up and why.</p>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="featured-title">
        <div className="wrap">
          <article className="blog-feature">
            <Link href={postPath(featured)} className="blog-feature-link">
              <PostCover post={featured} large />
              <div className="blog-feature-body">
                <p className="post-card-meta">Latest · {featured.category}<span aria-hidden="true"> · </span>{readMinutes(featured)} min read</p>
                <h2 id="featured-title">{featured.title}</h2>
                <p className="blog-feature-excerpt">{featured.excerpt}</p>
                <p className="post-card-date"><time dateTime={featured.date}>{formatDate(featured.date)}</time> · {featured.author}</p>
                <span className="blog-feature-go">Read the guide <ArrowRight size={18} aria-hidden="true" /></span>
              </div>
            </Link>
          </article>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="all-title">
        <div className="wrap">
          <h2 id="all-title" className="h3-like">More articles</h2>
          <BlogList posts={rest} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
