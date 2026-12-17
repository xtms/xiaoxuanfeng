import { Link } from 'react-router-dom';
import type { CategorySlug } from '../aiinfra/types';
import { CATEGORY_COLORS, CATEGORY_DESCRIPTIONS, GUIDE_CATEGORIES, URL_PREFIX, guideUrl } from '../aiinfra/metadata';

interface Props {
  slug: CategorySlug;
  count: number;
  /** 第一篇指南，用于「开始学习」直达 */
  firstGuideId?: string;
}

/** AIInfraGuide 风格分类卡片：模块色渐变 + 图标 + 文章数 */
export function AIInfraCategoryCard({ slug, count, firstGuideId }: Props) {
  const meta = GUIDE_CATEGORIES[slug];
  const color = CATEGORY_COLORS[slug];
  const desc = CATEGORY_DESCRIPTIONS[slug] ?? `${meta.label}相关的技术文档`;

  const href = count > 0 && firstGuideId ? guideUrl(slug, firstGuideId) : `/aiinfra/${URL_PREFIX[slug]}`;
  const disabled = count === 0;

  const card = (
    <div
      className="aiinfra-cat-card h-full"
      style={{
        background: `linear-gradient(135deg, ${color}14, ${color}08)`,
        borderColor: `${color}33`,
        opacity: disabled ? 0.55 : 1,
        pointerEvents: disabled ? 'none' : undefined,
      }}
    >
      <div
        className="aiinfra-cat-icon"
        style={{
          background: `${color}1f`,
          boxShadow: `inset 0 0 0 1px ${color}40`,
        }}
      >
        <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>{meta.icon}</span>
      </div>
      <div className="flex items-center gap-2" style={{ marginBottom: 8 }}>
        <h3 style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--vp-c-text-1)' }}>{meta.label}</h3>
      </div>
      <p className="aiinfra-cat-desc">{desc}</p>
      <div className="aiinfra-cat-footer">
        <span className="aiinfra-cat-count" style={{ color }}>{count} 篇文章</span>
        {disabled ? (
          <span style={{ fontSize: '0.8rem', color: 'var(--vp-c-text-3)' }}>规划中</span>
        ) : (
          <span style={{ fontSize: '0.85rem', color: 'var(--vp-c-brand)', fontWeight: 500 }}>探索 →</span>
        )}
      </div>
    </div>
  );

  return disabled ? (
    <div>{card}</div>
  ) : (
    <Link to={href} className="no-underline" style={{ color: 'inherit' }}>
      {card}
    </Link>
  );
}
