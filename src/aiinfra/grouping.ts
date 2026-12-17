/** 章节分组：把分类下的文章按「第N章」文件 + chapter 字段归组（移植自 AIInfraGuide） */
import type { GuideEntry } from './types';

export interface ChapterGroup {
  /** 章节文件本身（标题为「第N章…」） */
  chapter: GuideEntry;
  /** 归属该章节的文章 */
  children: GuideEntry[];
}

export interface GroupedResult {
  chapters: ChapterGroup[];
  /** 不属于任何章节的文章 */
  ungrouped: GuideEntry[];
}

const CHAPTER_TITLE_RE = /^第(\d+)章/;

function isChapterItem(item: GuideEntry): boolean {
  return CHAPTER_TITLE_RE.test(item.meta.title);
}

function getChapterNumber(item: GuideEntry): number {
  const m = item.meta.title.match(CHAPTER_TITLE_RE);
  return m ? parseInt(m[1], 10) : 0;
}

/** 按章节分组；章节文件成为组头，带 chapter 字段的文章归入对应章节，其余进 ungrouped */
export function groupByChapter(items: GuideEntry[]): GroupedResult {
  const sorted = [...items].sort((a, b) => a.meta.order - b.meta.order);

  const chapterEntries = sorted.filter(isChapterItem);
  const regularArticles = sorted.filter((item) => !isChapterItem(item));

  const chapterMap = new Map<number, ChapterGroup>();
  for (const ch of chapterEntries) {
    const num = getChapterNumber(ch);
    chapterMap.set(num, { chapter: ch, children: [] });
  }

  const ungrouped: GuideEntry[] = [];
  for (const article of regularArticles) {
    const chNum = article.meta.chapter;
    if (chNum !== undefined && chapterMap.has(chNum)) {
      chapterMap.get(chNum)!.children.push(article);
    } else {
      ungrouped.push(article);
    }
  }

  const chapters = [...chapterMap.values()].sort(
    (a, b) => getChapterNumber(a.chapter) - getChapterNumber(b.chapter),
  );

  return { chapters, ungrouped };
}

/** 展平为阅读顺序：ungrouped 在前，然后 章节1→其子文章→章节2→… */
export function flattenChapterOrder(items: GuideEntry[]): GuideEntry[] {
  const { chapters, ungrouped } = groupByChapter(items);
  const result: GuideEntry[] = [...ungrouped];
  for (const group of chapters) {
    result.push(group.chapter);
    result.push(...group.children);
  }
  return result;
}
