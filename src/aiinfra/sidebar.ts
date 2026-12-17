/** 生成 AIInfra 侧边栏：分类 → 章节分组 → 文章（复用现有 SidebarItem 结构）
 *  侧边栏跟随顶部菜单联动：知识库类顶部项显示对应分类子目录，模块项显示各自目录。 */
import { categoryCounts, getGuidesByCategory, groupInterviewsByCompany } from './content';
import { CATEGORY_COLORS, URL_PREFIX } from './metadata';
import { groupByChapter } from './grouping';
import type { CategorySlug } from './types';
import type { SidebarItem } from '../components/sidebarData';
import { llmSidebar, deepinferSidebar, autoDriveSidebar } from '../components/sidebarData';

/** 侧边栏用的分类短名 */
const SHORT_LABEL: Record<string, string> = {
  'learning-path': '学习路线',
  prerequisites: '前置知识',
  'cuda-optimization': 'CUDA 算子优化',
  'distributed-training': '分布式训练',
  'inference-optimization': '推理优化',
};

/** 单分类的章节+文章子项（不含分类头） */
function buildCategoryChildren(catSlug: CategorySlug): SidebarItem[] {
  const { chapters, ungrouped } = groupByChapter(getGuidesByCategory(catSlug));

  const children: SidebarItem[] = [];

  for (const article of ungrouped) {
    children.push({
      to: `/aiinfra/${URL_PREFIX[catSlug]}/${article.id}`,
      label: article.meta.title,
    });
  }

  for (const group of chapters) {
    const chapterChildren: SidebarItem[] = group.children.map((article) => ({
      to: `/aiinfra/${URL_PREFIX[catSlug]}/${article.id}`,
      label: article.meta.title,
    }));
    children.push({
      to: `/aiinfra/${URL_PREFIX[catSlug]}/${group.chapter.id}`,
      label: group.chapter.meta.title,
      children: chapterChildren,
    });
  }

  return children;
}

function categoryHeader(catSlug: CategorySlug, count: number, label: string): SidebarItem {
  return {
    label: `${SHORT_LABEL[catSlug] ?? label} (${count})`,
    // AIInfraGuide 分类头样式：彩色圆点 + 文本，不用 emoji
    color: CATEGORY_COLORS[catSlug],
    children: buildCategoryChildren(catSlug),
  };
}

/** 「AI Infra 学习路线」顶级链接（分类子目录顶部常驻，仿 AIInfraGuide） */
function learningRouteLink(): SidebarItem | undefined {
  const lp = categoryCounts.find((c) => c.slug === 'learning-path');
  if (!lp?.firstGuide) return undefined;
  return {
    to: `/aiinfra/${URL_PREFIX['learning-path']}/${lp.firstGuide.id}`,
    label: 'AI Infra 学习路线',
  };
}

/** 单分类子目录：学习路线链接 + 分类头（彩色圆点 + 章节树） */
function buildCategorySidebar(catSlug: CategorySlug): SidebarItem[] {
  const cat = categoryCounts.find((c) => c.slug === catSlug);
  if (!cat) return [];
  const result: SidebarItem[] = [];
  const lp = learningRouteLink();
  if (lp) result.push(lp);
  result.push(categoryHeader(catSlug, cat.count, cat.label));
  return result;
}

/** 面试宝典子目录：tier（彩色圆点）→ 公司 → 面试题 */
export const interviewSidebar: SidebarItem[] = groupInterviewsByCompany().map((tier) => ({
  label: `${tier.label} (${tier.companies.reduce((n, c) => n + c.articles.length, 0)})`,
  color: tier.color,
  children: tier.companies.map((company) => ({
    label: `${company.company} (${company.articles.length})`,
    children: company.articles.map((article) => ({
      to: `/aiinfra/interview/${article.id}`,
      label: article.meta.title,
    })),
  })),
}));

/** 各分类子目录预计算（静态，避免每次渲染重建） */
type ScopedSlug = 'prerequisites' | 'cuda-optimization' | 'distributed-training' | 'inference-optimization';
const SCOPED_CATEGORY_SIDEBARS: Record<ScopedSlug, SidebarItem[]> = {
  prerequisites: buildCategorySidebar('prerequisites'),
  'cuda-optimization': buildCategorySidebar('cuda-optimization'),
  'distributed-training': buildCategorySidebar('distributed-training'),
  'inference-optimization': buildCategorySidebar('inference-optimization'),
};

/** 完整 AIInfra 知识树（分类 → 章节 → 文章 + 面试 + 更新日志） */
export const aiinfraSidebar: SidebarItem[] = [
  { to: '/aiinfra', label: '知识库首页', end: true },
  ...(() => {
    const lp = learningRouteLink();
    return lp ? [lp] : [];
  })(),
  // 各分类头分组（每个子目录数组的最后一个元素；学习路线链接已单独添加）
  ...Object.values(SCOPED_CATEGORY_SIDEBARS).map((items) => items[items.length - 1]),
  { to: '/aiinfra/interview', label: '面试宝典' },
  { to: '/aiinfra/blog/update-log', label: '更新日志' },
];

export interface SidebarContext {
  /** 侧边栏顶部标题（当前区段名） */
  title: string;
  items: SidebarItem[];
}

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

/** 顶部菜单联动：按路径返回当前区段的子目录侧边栏。
 *  知识库类（/aiinfra/prerequisites|/cuda|/inference|/distributed）显示对应分类章节树；
 *  面试宝典 / 知识库首页显示完整树与面试分组；三个模块显示各自目录。 */
export function getSidebarForPath(pathname: string): SidebarContext {
  const path = safeDecode(pathname);
  if (path.startsWith('/deepinfer')) return { title: 'DeepInfer', items: deepinferSidebar };
  if (path.startsWith('/auto-drive')) return { title: '自动驾驶', items: autoDriveSidebar };
  if (path.startsWith('/aiinfra/interview')) return { title: '面试宝典', items: interviewSidebar };
  if (path.startsWith('/aiinfra/prerequisites')) {
    return { title: 'AIInfra 前置知识', items: SCOPED_CATEGORY_SIDEBARS.prerequisites };
  }
  if (path.startsWith('/aiinfra/cuda')) {
    return { title: 'CUDA 算子优化', items: SCOPED_CATEGORY_SIDEBARS['cuda-optimization'] };
  }
  if (path.startsWith('/aiinfra/distributed')) {
    return { title: '分布式训练', items: SCOPED_CATEGORY_SIDEBARS['distributed-training'] };
  }
  if (path.startsWith('/aiinfra/inference')) {
    return { title: '推理优化', items: SCOPED_CATEGORY_SIDEBARS['inference-optimization'] };
  }
  if (path.startsWith('/aiinfra')) return { title: 'AI Infra 知识库', items: aiinfraSidebar };
  return { title: 'LLM 推理框架', items: llmSidebar };
}

/** 全部侧边栏变体（供默认折叠收集分组 label） */
export function allSidebarVariants(): SidebarItem[][] {
  return [
    aiinfraSidebar,
    ...Object.values(SCOPED_CATEGORY_SIDEBARS),
    interviewSidebar,
  ];
}
