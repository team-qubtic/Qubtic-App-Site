import Link from 'next/link';
import { PostCover } from './PostCover';
import { formatDate, postPath, readMinutes, type Post } from '@/data/blog';

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card">
      <Link href={postPath(post)} className="post-card-link">
        <PostCover post={post} />
        <div className="post-card-body">
          <p className="post-card-meta">{post.category}<span aria-hidden="true"> · </span>{readMinutes(post)} min read</p>
          <h3>{post.title}</h3>
          <p className="post-card-excerpt">{post.excerpt}</p>
          <p className="post-card-date"><time dateTime={post.date}>{formatDate(post.date)}</time></p>
        </div>
      </Link>
    </article>
  );
}
