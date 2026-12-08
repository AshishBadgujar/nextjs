import Link from 'next/link'
import { formatDate, excerpt } from '@/lib/format'
import type { IBlog } from '@/types'

export default function PostCard({ blog }: { blog: IBlog }) {
   return (
      <article className="post-card">
         {blog.tag && <span className="tag">{blog.tag}</span>}
         <h3 className="post-card__title">
            <Link href={`/blog/${blog.id}`}>{blog.title}</Link>
         </h3>
         <p className="post-card__excerpt">{excerpt(blog.content, 120)}</p>
         <div className="byline">
            <span className="byline__author">{blog.authorName}</span>
            <span>{formatDate(blog.updatedAt)}</span>
         </div>
      </article>
   )
}
