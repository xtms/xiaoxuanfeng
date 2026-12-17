import { allPosts } from '../../aiinfra/content';
import { MarkdownView } from '../../components/MarkdownView';
import { NotFoundHint } from './NotFoundHint';

function formatDate(date?: string): string {
  if (!date) return '';
  return date.slice(0, 10);
}

export function UpdateLogPage() {
  // 目前 posts 集合仅一篇更新日志，直接展示；未来多篇时按日期倒序列出
  const post = allPosts[0];

  if (!post) return <NotFoundHint />;

  return (
    <div className="prose max-w-none">
      <div className="page-meta" style={{ marginBottom: 8 }}>
        {post.meta.pubDate && <span className="page-meta-item">📅 {formatDate(post.meta.pubDate)}</span>}
        {post.meta.tags.length > 0 && (
          <span className="page-meta-item">🏷️ {post.meta.tags.join(' · ')}</span>
        )}
      </div>
      <h1 style={{ fontSize: '1.9rem', margin: '0 0 24px' }}>
        {post.meta.title ?? '更新日志'}
      </h1>
      <MarkdownView source={post.body} />
    </div>
  );
}
