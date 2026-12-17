/**
 * 极简 YAML 子集 frontmatter 解析器。
 * 只处理 AIInfraGuide 内容实际用到的字段形态：
 *   - 引号字符串："..."/'...' 或裸字符串
 *   - 行内数组：[a, "b", c]
 *   - 数字 / 布尔
 *   - 日期/时间戳（pubDate: 2026-04-16 或 2026-04-16 10:00:00）——保留为字符串
 * 不支持的形态（嵌套对象、多行块等）原样返回或忽略，符合本项目内容约束。
 */

export type FrontmatterValue = string | number | boolean | string[];

export interface ParsedFrontmatter {
  data: Record<string, FrontmatterValue>;
  /** 去除 frontmatter 后的正文 */
  content: string;
  /** 原始 frontmatter 块（不含分隔线），便于调试 */
  raw: string;
}

const FM_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

function parseArray(raw: string): string[] {
  const inner = raw.replace(/^\[/, '').replace(/\]$/, '');
  if (inner.trim() === '') return [];
  return inner
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => {
      if (
        (s.startsWith('"') && s.endsWith('"')) ||
        (s.startsWith("'") && s.endsWith("'"))
      ) {
        return s.slice(1, -1);
      }
      return s;
    });
}

function parseScalar(raw: string): FrontmatterValue {
  const s = raw.trim();
  if (s.length === 0) return '';
  if (
    (s.startsWith('"') && s.endsWith('"')) ||
    (s.startsWith("'") && s.endsWith("'"))
  ) {
    return s.slice(1, -1);
  }
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+$/.test(s)) return parseInt(s, 10);
  if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s);
  // 其余（含日期、裸字符串）按字符串处理
  return s;
}

export function parseFrontmatter(md: string): ParsedFrontmatter {
  const match = md.match(FM_RE);
  if (!match) {
    return { data: {}, content: md, raw: '' };
  }
  const raw = match[1];
  const data: Record<string, FrontmatterValue> = {};
  for (const line of raw.split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (!key) continue;
    if (value.startsWith('[')) {
      data[key] = parseArray(value);
    } else {
      data[key] = parseScalar(value);
    }
  }
  return {
    data,
    content: md.slice(match[0].length),
    raw,
  };
}
