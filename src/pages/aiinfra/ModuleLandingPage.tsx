import { Link, Navigate, useParams } from 'react-router-dom';
import {
  MODULE_METADATA,
  URL_PREFIX,
  categoryFromPrefix,
  guideUrl,
} from '../../aiinfra/metadata';
import { categoryCounts, getGuidesByCategory } from '../../aiinfra/content';
import { groupByChapter } from '../../aiinfra/grouping';
import type { CategorySlug } from '../../aiinfra/types';
import { NotFoundHint } from './NotFoundHint';

function ModuleChapterCard({ slug }: { slug: CategorySlug }) {
  const guides = getGuidesByCategory(slug);
  const { chapters, ungrouped } = groupByChapter(guides);
  const urlPrefix = URL_PREFIX[slug];

  return (
    <div className="flex flex-col gap-4">
      {ungrouped.length > 0 && (
        <div className="glass-card" style={{ padding: '20px 24px' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, margin: '0 0 12px', color: 'var(--vp-c-text-1)' }}>
            章节概览
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ungrouped.map((g) => (
              <li key={g.id}>
                <Link
                  to={`/aiinfra/${urlPrefix}/${g.id}`}
                  style={{ fontSize: '0.9rem', color: 'var(--vp-c-brand)', textDecoration: 'none' }}
                >
                  {g.meta.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {chapters.map((group) => (
        <div key={group.chapter.id} className="glass-card" style={{ padding: '20px 24px' }}>
          <Link
            to={`/aiinfra/${urlPrefix}/${group.chapter.id}`}
            style={{ textDecoration: 'none' }}
          >
            <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: '0 0 4px', color: 'var(--vp-c-text-1)' }}>
              {group.chapter.meta.title}
            </h3>
          </Link>
          <p style={{ fontSize: '0.85rem', color: 'var(--vp-c-text-3)', margin: '0 0 12px' }}>
            {group.chapter.meta.description}
          </p>
          {group.children.length > 0 && (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              {group.children.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/aiinfra/${urlPrefix}/${c.id}`}
                    style={{ fontSize: '0.9rem', color: 'var(--vp-c-brand)', textDecoration: 'none' }}
                  >
                    {c.meta.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

export function ModuleLandingPage() {
  const { prefix } = useParams<{ prefix: string }>();
  const category = prefix ? categoryFromPrefix(prefix) : undefined;

  if (!category) return <NotFoundHint />;

  const cat = categoryCounts.find((c) => c.slug === category);
  const first = cat?.firstGuide;
  // 学习路线只有一篇，/aiinfra/guides 直接跳到该文章
  if (category === 'learning-path' && first) {
    return <Navigate to={guideUrl(category, first.id)} replace />;
  }

  const meta = MODULE_METADATA[category];
  const color = meta?.color ?? '#3B82F6';

  return (
    <div className="prose max-w-none">
      {/* Hero */}
      <div className="aiinfra-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="aiinfra-badge" style={{ borderColor: `${color}55`, color }}>
          {cat?.icon} {cat?.label}
        </div>
        <h1 className="aiinfra-hero-title" style={{ fontSize: '1.8rem', margin: '16px 0 12px' }}>
          {meta?.title ?? cat?.label}
        </h1>
        <p className="aiinfra-hero-sub" style={{ fontSize: '0.95rem' }}>{meta?.description}</p>
        <div className="page-header-actions" style={{ marginTop: 24 }}>
          {first && (
            <Link to={guideUrl(category, first.id)} className="aiinfra-cta aiinfra-cta-primary" style={{ background: color, borderColor: color }}>
              📖 开始学习
            </Link>
          )}
          <span style={{ fontSize: '0.85rem', color: 'var(--vp-c-text-3)', alignSelf: 'center' }}>
            {cat?.count} 篇文章
          </span>
        </div>
      </div>

      {/* 章节目录 */}
      <h2>📑 章节目录</h2>
      <ModuleChapterCard slug={category} />

      {/* 前置要求 */}
      {meta?.prerequisites && (
        <>
          <h2 style={{ marginTop: 48 }}>🧩 前置要求</h2>
          <div className="callout callout-info">
            <div className="callout-title">💡 开始前建议</div>
            <div>{meta.prerequisites}</div>
          </div>
        </>
      )}

      {/* 学习建议 */}
      {meta?.tips && meta.tips.length > 0 && (
        <>
          <h2 style={{ marginTop: 48 }}>🧭 学习建议</h2>
          <ul>
            {meta.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </>
      )}

      {/* 延伸资源 */}
      {meta?.resources && meta.resources.length > 0 && (
        <>
          <h2 style={{ marginTop: 48 }}>🔗 延伸资源</h2>
          <div className="feature-grid">
            {meta.resources.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card no-underline flex flex-col gap-2"
                style={{ color: 'inherit', padding: '18px 22px' }}
              >
                <div className="flex items-center gap-2">
                  <span className="tag" style={{ fontSize: '0.7rem' }}>{r.type}</span>
                  <span className="font-semibold" style={{ color: 'var(--vp-c-text-1)', fontSize: '0.92rem' }}>
                    {r.title}
                  </span>
                  <span style={{ color: 'var(--vp-c-text-3)', marginLeft: 'auto', fontSize: '0.8rem' }}>↗</span>
                </div>
                <span style={{ fontSize: '0.83rem', color: 'var(--vp-c-text-2)', lineHeight: 1.6 }}>
                  {r.description}
                </span>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
