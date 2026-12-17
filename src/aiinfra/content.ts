/** 内容加载：用 import.meta.glob 全量加载 markdown，解析 frontmatter 并建索引 */
import { parseFrontmatter } from './frontmatter';
import { GUIDE_CATEGORIES, TIER_META, TIER_ORDER } from './metadata';
import type {
  CategorySlug,
  GuideEntry,
  GuideMeta,
  InterviewEntry,
  InterviewMeta,
  PostEntry,
  PostMeta,
} from './types';

const modules = import.meta.glob('/src/aiinfra/content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const CONTENT_ROOT = '/src/aiinfra/content/';

function toTags(raw?: unknown): string[] {
  return Array.isArray(raw) ? raw.filter((t): t is string => typeof t === 'string') : [];
}

function toStr(raw?: unknown): string | undefined {
  return typeof raw === 'string' ? raw : undefined;
}

function toNum(raw?: unknown): number {
  return typeof raw === 'number' ? raw : 0;
}

function toBool(raw?: unknown): boolean | undefined {
  return typeof raw === 'boolean' ? raw : undefined;
}

const guides: GuideEntry[] = [];
const interviews: InterviewEntry[] = [];
const posts: PostEntry[] = [];

for (const [key, source] of Object.entries(modules)) {
  if (!key.startsWith(CONTENT_ROOT)) continue;
  const rel = key.slice(CONTENT_ROOT.length);
  const parts = rel.split('/');
  const collection = parts[0];
  const id = parts.slice(1).join('/').replace(/\.md$/, '');

  const { data, content } = parseFrontmatter(source);

  if (collection === 'guides') {
    const category = toStr(data.category) as CategorySlug | undefined;
    if (!category || !GUIDE_CATEGORIES[category]) continue;
    const meta: GuideMeta = {
      title: toStr(data.title) ?? id,
      description: toStr(data.description),
      pubDate: toStr(data.pubDate),
      updatedDate: toStr(data.updatedDate),
      category,
      order: toNum(data.order),
      chapter: typeof data.chapter === 'number' ? data.chapter : undefined,
      tags: toTags(data.tags),
      draft: toBool(data.draft),
    };
    guides.push({ id, meta, body: content });
  } else if (collection === 'interview') {
    const company = toStr(data.company);
    if (!company) continue;
    const meta: InterviewMeta = {
      title: toStr(data.title) ?? id,
      description: toStr(data.description),
      pubDate: toStr(data.pubDate),
      company,
      tier: toStr(data.tier) ?? '综合',
      interviewType: toStr(data.interviewType),
      round: toStr(data.round),
      order: toNum(data.order),
      tags: toTags(data.tags),
      draft: toBool(data.draft),
    };
    interviews.push({ id, meta, body: content });
  } else if (collection === 'posts') {
    const meta: PostMeta = {
      title: toStr(data.title),
      description: toStr(data.description),
      pubDate: toStr(data.pubDate),
      tags: toTags(data.tags),
      draft: toBool(data.draft),
    };
    posts.push({ id, meta, body: content });
  }
}

// 按分类 order + 文章 order 排序
const categoryOrder: Record<CategorySlug, number> = Object.fromEntries(
  Object.entries(GUIDE_CATEGORIES).map(([slug, meta]) => [slug, meta.order]),
) as Record<CategorySlug, number>;

function sortGuides(list: GuideEntry[]): GuideEntry[] {
  return [...list].sort(
    (a, b) =>
      (categoryOrder[a.meta.category] ?? 99) - (categoryOrder[b.meta.category] ?? 99) ||
      a.meta.order - b.meta.order ||
      a.id.localeCompare(b.id, 'zh'),
  );
}

export const allGuides: GuideEntry[] = sortGuides(guides);
export const allInterviews: InterviewEntry[] = [...interviews].sort(
  (a, b) => a.meta.order - b.meta.order,
);
export const allPosts: PostEntry[] = [...posts].sort((a, b) =>
  String(b.meta.pubDate ?? '').localeCompare(String(a.meta.pubDate ?? '')),
);

const guideById = new Map(allGuides.map((g) => [g.id, g]));
const interviewById = new Map(allInterviews.map((g) => [g.id, g]));

export function getGuide(id: string): GuideEntry | undefined {
  return guideById.get(id);
}

export function getInterview(id: string): InterviewEntry | undefined {
  return interviewById.get(id);
}

export function getGuidesByCategory(category: CategorySlug): GuideEntry[] {
  return sortGuides(allGuides.filter((g) => g.meta.category === category));
}

export interface CategoryCount {
  slug: CategorySlug;
  label: string;
  icon: string;
  count: number;
  /** 每分类第一篇（order 最小），用于「开始学习」链接 */
  firstGuide?: GuideEntry;
}

export const categoryCounts: CategoryCount[] = Object.entries(GUIDE_CATEGORIES)
  .map(([slug, meta]) => {
    const list = getGuidesByCategory(slug as CategorySlug);
    return {
      slug: slug as CategorySlug,
      label: meta.label,
      icon: meta.icon,
      count: list.length,
      firstGuide: list[0],
    };
  })
  .filter((c) => c.count > 0);

export interface CompanyGroup {
  company: string;
  articles: InterviewEntry[];
}

export interface TierGroup {
  tier: string;
  label: string;
  color: string;
  companies: CompanyGroup[];
}

/** 按 tier → company 分组面试题（排序：tier 顺序，公司按文章数降序） */
export function groupInterviewsByCompany(): TierGroup[] {
  const tierMap = new Map<string, Map<string, InterviewEntry[]>>();
  for (const item of allInterviews) {
    const tier = item.meta.tier;
    if (!tierMap.has(tier)) tierMap.set(tier, new Map());
    const companyMap = tierMap.get(tier)!;
    if (!companyMap.has(item.meta.company)) companyMap.set(item.meta.company, []);
    companyMap.get(item.meta.company)!.push(item);
  }
  const result: TierGroup[] = [];
  for (const tier of TIER_ORDER) {
    const companyMap = tierMap.get(tier);
    if (!companyMap) continue;
    const meta = TIER_META[tier] ?? { label: tier, color: '#6B7280' };
    const companies: CompanyGroup[] = [...companyMap.entries()]
      .map(([company, articles]) => ({ company, articles }))
      .sort((a, b) => b.articles.length - a.articles.length);
    result.push({ tier, ...meta, companies });
  }
  return result;
}
