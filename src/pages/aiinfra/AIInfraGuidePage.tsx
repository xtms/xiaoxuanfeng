import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getGuide, getGuidesByCategory } from '../../aiinfra/content';
import { CATEGORY_COLORS, GUIDE_CATEGORIES, URL_PREFIX } from '../../aiinfra/metadata';
import { flattenChapterOrder } from '../../aiinfra/grouping';
import { MarkdownView } from '../../components/MarkdownView';
import { NotFoundHint } from './NotFoundHint';

function formatDate(date?: string): string {
  if (!date) return '';
  return date.slice(0, 10);
}

export function AIInfraGuidePage() {
  const { prefix, '*': splat } = useParams<{ prefix: string; '*': string }>();

  const guide = useMemo(() => (splat ? getGuide(splat) : undefined), [splat]);

  // 同分类内上一篇/下一篇（展平为阅读顺序）；所有 hook 必须在早退前执行
  const sameCategory = useMemo(
    () => (guide?.meta.category ? flattenChapterOrder(getGuidesByCategory(guide.meta.category)) : []),
    [guide],
  );
  const idx = guide ? sameCategory.findIndex((g) => g.id === guide.id) : -1;
  const prev = idx > 0 ? sameCategory[idx - 1] : undefined;
  const next = idx >= 0 && idx < sameCategory.length - 1 ? sameCategory[idx + 1] : undefined;

  if (!guide) return <NotFoundHint />;

  // 校验 URL 前缀与分类一致（防止 /aiinfra/cuda/模块一-… 这类错位链接）
  const category = guide.meta.category;
  const prefixMatches = prefix === URL_PREFIX[category];
  if (!prefixMatches) return <NotFoundHint />;

  const catMeta = GUIDE_CATEGORIES[category];
  const color = CATEGORY_COLORS[category];

  return (
    <div className="prose max-w-none">
      {/* 面包屑 + 模块色 chip */}
      <div className="flex items-center gap-3 flex-wrap" style={{ marginBottom: 16 }}>
        <Link
          to={`/aiinfra/${prefix}`}
          className="no-underline"
          style={{ fontSize: '0.82rem', color: 'var(--vp-c-text-3)' }}
        >
          ← {catMeta.label}
        </Link>
        <span
          className="tag no-underline"
          style={{ borderColor: `${color}55`, color, background: `${color}14`, fontSize: '0.72rem' }}
        >
          {catMeta.icon} {catMeta.label}
        </span>
        {guide.meta.chapter !== undefined && (
          <span style={{ fontSize: '0.8rem', color: 'var(--vp-c-text-3)' }}>
            第 {guide.meta.chapter} 章
          </span>
        )}
      </div>

      {/* 标题与元信息 */}
      <h1 style={{ fontSize: '1.9rem', margin: '0 0 12px' }}>{guide.meta.title}</h1>
      <div className="page-meta" style={{ marginBottom: 8 }}>
        {guide.meta.pubDate && <span className="page-meta-item">📅 {formatDate(guide.meta.pubDate)}</span>}
        {guide.meta.updatedDate && <span className="page-meta-item">🔄 更新于 {formatDate(guide.meta.updatedDate)}</span>}
        {guide.meta.tags.length > 0 && (
          <span className="page-meta-item">🏷️ {guide.meta.tags.join(' · ')}</span>
        )}
      </div>
      {guide.meta.description && (
        <p style={{ color: 'var(--vp-c-text-3)', fontSize: '0.9rem', margin: '0 0 24px' }}>
          {guide.meta.description}
        </p>
      )}

      {/* 正文 */}
      <MarkdownView source={guide.body} />

      {/* 上一篇 / 下一篇 */}
      {(prev || next) && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: prev && next ? '1fr 1fr' : '1fr',
            gap: 12,
            marginTop: 56,
            paddingTop: 24,
            borderTop: '1px solid var(--vp-c-divider)',
          }}
        >
          {prev && (
            <Link to={`/aiinfra/${URL_PREFIX[category]}/${prev.id}`} className="glass-card no-underline" style={{ color: 'inherit', padding: '16px 20px' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--vp-c-text-3)', marginBottom: 4 }}>← 上一篇</div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--vp-c-text-1)' }}>{prev.meta.title}</div>
            </Link>
          )}
          {next && (
            <Link
              to={`/aiinfra/${URL_PREFIX[category]}/${next.id}`}
              className="glass-card no-underline"
              style={{ color: 'inherit', padding: '16px 20px', textAlign: 'right' }}
            >
              <div style={{ fontSize: '0.75rem', color: 'var(--vp-c-text-3)', marginBottom: 4 }}>下一篇 →</div>
              <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--vp-c-text-1)' }}>{next.meta.title}</div>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
