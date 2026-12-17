/** AIInfra 知识库内容类型定义 */

export type CategorySlug =
  | 'learning-path'
  | 'prerequisites'
  | 'cuda-optimization'
  | 'distributed-training'
  | 'inference-optimization'
  | 'performance-analysis';

export interface GuideMeta {
  title: string;
  description?: string;
  pubDate?: string;
  updatedDate?: string;
  category: CategorySlug;
  order: number;
  /** 归属章节号（与「第N章」章节文件对应） */
  chapter?: number;
  tags: string[];
  draft?: boolean;
}

export interface GuideEntry {
  /** 相对 docs/guides 去掉 .md 的路径（与 Astro guide.id 一致） */
  id: string;
  meta: GuideMeta;
  body: string;
}

export interface InterviewMeta {
  title: string;
  description?: string;
  pubDate?: string;
  company: string;
  /** T0–T5 / 综合 */
  tier: string;
  interviewType?: string;
  round?: string;
  order: number;
  tags: string[];
  draft?: boolean;
}

export interface InterviewEntry {
  /** 去掉 .md 的文件名 */
  id: string;
  meta: InterviewMeta;
  body: string;
}

export interface PostMeta {
  title?: string;
  description?: string;
  pubDate?: string;
  tags: string[];
  draft?: boolean;
}

export interface PostEntry {
  id: string;
  meta: PostMeta;
  body: string;
}
