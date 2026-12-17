import { useEffect, useRef } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { renderMarkdown } from '../aiinfra/markdown';
import { MermaidDiagram } from './MermaidDiagram';

interface Props {
  source: string;
  className?: string;
}

async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }
}

/**
 * 渲染 AIInfra markdown 内容。
 * 用 effect 手动写入 innerHTML（而非 dangerouslySetInnerHTML），保证 StrictMode
 * 双执行时后处理（mermaid / 复制按钮 / 参考资料小节）可幂等重建。
 */
export function MarkdownView({ source, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    root.innerHTML = renderMarkdown(source);

    const cleanups: (() => void)[] = [];

    // 「参考资料」小节：把「## 参考资料」到下一个 h2 之间的内容包进 .references
    const headings = Array.from(root.querySelectorAll('h2'));
    for (const h of headings) {
      if ((h.textContent ?? '').includes('参考资料')) {
        const section = document.createElement('section');
        section.className = 'references';
        let node = h.nextElementSibling;
        while (node && node.tagName !== 'H2') {
          const next = node.nextElementSibling;
          section.appendChild(node);
          node = next;
        }
        h.insertAdjacentElement('afterend', section);
      }
    }

    // 代码块复制按钮（文本取自 code.textContent，自动还原 HTML 实体）
    const blocks = Array.from(root.querySelectorAll<HTMLElement>('pre.md-code-block'));
    for (const block of blocks) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'md-copy-btn';
      btn.textContent = '复制';
      block.appendChild(btn);
      const copy = () => {
        const code = block.querySelector('code')?.textContent ?? '';
        void copyText(code);
        btn.textContent = '已复制 ✓';
        setTimeout(() => (btn.textContent = '复制'), 1500);
      };
      btn.addEventListener('click', copy);
      cleanups.push(() => btn.removeEventListener('click', copy));
    }

    // mermaid：把 <pre class="md-mermaid-host"> 替换为 <MermaidDiagram>
    const mermaidRoots: Root[] = [];
    const hosts = Array.from(root.querySelectorAll<HTMLElement>('pre.md-mermaid-host'));
    for (const host of hosts) {
      const chart = host.querySelector('code')?.textContent ?? '';
      const container = document.createElement('div');
      host.replaceWith(container);
      const mRoot = createRoot(container);
      mRoot.render(<MermaidDiagram chart={chart} />);
      mermaidRoots.push(mRoot);
    }
    cleanups.push(() => {
      // MermaidDiagram 懒渲染含异步 mermaid.render + 滚动监听，卸载时同步 unmount 可能
      // 撞上其渲染中状态（React 19 告警 "unmount a root while rendering"）。
      // 延到微任务执行即可避免竞态；容器 DOM 已随父级卸载，不影响清理。
      queueMicrotask(() => {
        for (const r of mermaidRoots) r.unmount();
      });
    });

    return () => {
      for (const fn of cleanups) fn();
    };
  }, [source]);

  return <div ref={ref} className={`prose aiinfra-prose ${className ?? ''}`} />;
}
