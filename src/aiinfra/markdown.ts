/**
 * AIInfra 内容 Markdown 渲染管线。
 * marked v16 自定义 renderer + KaTeX 公式 + DOMPurify 净化 + 图片/站内链接改写。
 */
import { Marked, Renderer } from 'marked';
import katex from 'katex';
import DOMPurify from 'dompurify';
import 'katex/dist/katex.min.css';

const renderer = new Renderer();

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** 图片 src 改写：相对 public/images 与 /AIInfraGuide/images 统一指向本站 /images */
function rewriteImageSrc(src: string): string {
  if (src.startsWith('/AIInfraGuide/images/')) return `/images/${src.slice('/AIInfraGuide/images/'.length)}`;
  if (src.includes('/public/images/')) {
    const idx = src.indexOf('/public/images/');
    return `/images/${src.slice(idx + '/public/images/'.length)}`;
  }
  return src;
}

renderer.code = ({ text, lang }) => {
  if ((lang || '').toLowerCase() === 'mermaid') {
    return `<pre class="md-mermaid-host"><code>${escapeHtml(text)}</code></pre>`;
  }
  return `<pre class="md-code-block" data-lang="${escapeHtml(lang || '')}"><code>${escapeHtml(text)}</code></pre>`;
};

renderer.image = ({ href, title, text }) => {
  const src = rewriteImageSrc(href);
  const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
  return `<img src="${escapeHtml(src)}" alt="${escapeHtml(text || '')}"${titleAttr} loading="lazy">`;
};

renderer.link = function (this: Renderer, { href, title, tokens }) {
  const inner = this.parser.parseInline(tokens);
  const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
  // 站内链接：/AIInfraGuide/<prefix>/<id> → /aiinfra/<prefix>/<id>（纯前缀替换）
  if (href.startsWith('/AIInfraGuide/')) {
    return `<a href="${escapeHtml(`/aiinfra/${href.slice('/AIInfraGuide/'.length)}`)}"${titleAttr}>${inner}</a>`;
  }
  // 锚点 / 邮件
  if (href.startsWith('#') || href.startsWith('mailto:')) {
    return `<a href="${escapeHtml(href)}"${titleAttr}>${inner}</a>`;
  }
  // 外链：新窗口
  if (/^(https?:)?\/\//.test(href)) {
    return `<a href="${escapeHtml(href)}"${titleAttr} target="_blank" rel="noopener noreferrer">${inner}</a>`;
  }
  return `<a href="${escapeHtml(href)}"${titleAttr}>${inner}</a>`;
};

const markdown = new Marked({
  gfm: true,
  breaks: false,
  renderer,
});

/** 渲染 markdown → 净化后的 HTML 字符串 */
export function renderMarkdown(md: string): string {
  // 1) 去掉 <!-- more --> 阅读更多标记
  let source = md.replace(/<!--\s*more\s*-->\s*/g, '');

  // 2) KaTeX：$$…$$（块级）与 $…$（行内）替换为占位符，
  //    只处理围栏代码块之外的内容，防止误伤代码里的 $；marked 渲染完再还原。
  const math: string[] = [];
  const blockRe = /\$\$([\s\S]+?)\$\$/g;
  const inlineRe = /(?<!\\)\$([^\s$][^$\n]*)\$/g;
  const parts = source.split(/```/);
  source = parts
    .map((part, i) => {
      if (i % 2 === 1) return part; // 代码块原样
      return part
        .replace(blockRe, (_, tex) => {
          math.push(katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false }));
          return `@@MATH:${math.length - 1}@@`;
        })
        .replace(inlineRe, (_, tex) => {
          math.push(katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false }));
          return `@@MATH:${math.length - 1}@@`;
        });
    })
    .join('```');

  // 3) marked 渲染
  let html = markdown.parse(source) as string;

  // 4) 还原 KaTeX 占位符
  html = html.replace(/@@MATH:(\d+)@@/g, (_, i) => math[Number(i)] ?? '');

  // 5) 原始 HTML 里的图片引用统一改写（markdown 语法之外的 <img>）
  html = html.replace(/src="\/AIInfraGuide\/images\//g, 'src="/images/');
  html = html.replace(/src="(?:\.\.\/)+public\/images\//g, 'src="/images/');

  // 6) 净化
  return DOMPurify.sanitize(html, { ADD_ATTR: ['loading'] });
}
