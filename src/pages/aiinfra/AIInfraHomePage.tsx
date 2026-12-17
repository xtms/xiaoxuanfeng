import { Link } from 'react-router-dom';
import { allGuides, allInterviews, allPosts, categoryCounts } from '../../aiinfra/content';
import { GUIDE_CATEGORIES, guideUrl } from '../../aiinfra/metadata';
import type { CategorySlug } from '../../aiinfra/types';
import { AIInfraCategoryCard } from '../../components/AIInfraCategoryCard';

const stats = [
  { value: String(allGuides.length), label: '篇教程' },
  { value: String(allInterviews.length), label: '篇面试题' },
  { value: '6', label: '大模块' },
  { value: '持续', label: '更新中' },
];

/** 最近更新日志（posts + 置顶的学习路线） */
const latestPosts = [...allPosts].slice(0, 3);

function formatDate(date?: string): string {
  if (!date) return '';
  return date.slice(0, 10);
}

export function AIInfraHomePage() {
  const lp = categoryCounts.find((c) => c.slug === 'learning-path');

  return (
    <div className="prose max-w-none">
      {/* Hero — AIInfraGuide style */}
      <div className="aiinfra-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="aiinfra-badge">
          <span className="aiinfra-badge-dot" />
          开源 AI Infra 学习指南
        </div>
        <h1 className="aiinfra-hero-title">
          <span className="aiinfra-hero-title-strong">AI Infra</span>{' '}
          <span className="aiinfra-hero-title-grad">知识库</span>
        </h1>
        <p className="aiinfra-hero-sub">从零开始深入理解 AI Infra 的全栈核心技术（持续更新中）</p>
        <p className="aiinfra-hero-sub2">
          从底层的 CUDA 编程到模型的分布式训练和推理优化，构建完整的 AI Infra 知识体系
        </p>
        <div className="page-header-actions" style={{ marginTop: 28 }}>
          {lp?.firstGuide && (
            <Link
              to={guideUrl('learning-path', lp.firstGuide.id)}
              className="aiinfra-cta aiinfra-cta-primary"
            >
              开始学习 →
            </Link>
          )}
          <a
            href="https://github.com/caomaolufei/AIInfraGuide"
            target="_blank"
            rel="noopener noreferrer"
            className="aiinfra-cta aiinfra-cta-ghost"
          >
            GitHub
          </a>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Category cards */}
      <h2>📚 知识库</h2>
      <p style={{ color: 'var(--vp-c-text-3)', margin: '0 0 20px', fontSize: '0.9rem' }}>
        系统化的 AI Infra 全栈核心技术学习文档
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(GUIDE_CATEGORIES).map(([slug]) => {
          const cat = categoryCounts.find((c) => c.slug === slug);
          return (
            <AIInfraCategoryCard
              key={slug}
              slug={slug as CategorySlug}
              count={cat?.count ?? 0}
              firstGuideId={cat?.firstGuide?.id}
            />
          );
        })}
      </div>

      {/* 最新更新日志 */}
      {latestPosts.length > 0 && (
        <>
          <h2 style={{ marginTop: 56 }}>📝 更新日志</h2>
          <div className="feature-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {latestPosts.map((post) => (
              <Link
                key={post.id}
                to={`/aiinfra/blog/${post.id}`}
                className="glass-card no-underline flex flex-col gap-2"
                style={{ color: 'inherit', padding: '20px 24px' }}
              >
                <time style={{ fontSize: '0.78rem', color: 'var(--vp-c-text-3)' }}>
                  {formatDate(post.meta.pubDate)}
                </time>
                <span className="font-semibold" style={{ color: 'var(--vp-c-text-1)', fontSize: '0.95rem' }}>
                  {post.meta.title}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--vp-c-text-2)' }}>
                  {post.meta.description}
                </span>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* 面试宝典 */}
      <h2 style={{ marginTop: 56 }}>🎯 面试宝典</h2>
      <p style={{ color: 'var(--vp-c-text-3)', margin: '0 0 20px', fontSize: '0.9rem' }}>
        {allInterviews.length} 篇真实面试题，按公司分级整理
      </p>
      <div className="glass-card flex flex-wrap items-center gap-3" style={{ padding: '20px 24px' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--vp-c-text-2)' }}>
          覆盖 {new Set(allInterviews.map((i) => i.meta.company)).size} 家公司，从大厂到独角兽：
        </span>
        <Link to="/aiinfra/interview" className="tag tag-accent no-underline" style={{ padding: '8px 20px' }}>
          进入面试宝典 →
        </Link>
      </div>
    </div>
  );
}
