'use client';
import { useState } from 'react';
import { PostCard } from './PostCard';
import type { Post } from '@/data/blog';

export function BlogList({ posts }: { posts: Post[] }) {
  const cats = ['All', ...Array.from(new Set(posts.map((p) => p.category)))];
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? posts : posts.filter((p) => p.category === cat);
  return (
    <>
      <div className="blog-filter" role="group" aria-label="Filter articles by topic">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="grid grid--3 blog-grid">
        {shown.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
      {shown.length === 0 && <p className="blog-empty">No articles in this topic yet.</p>}
    </>
  );
}
