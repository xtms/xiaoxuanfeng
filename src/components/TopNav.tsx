import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { allGuides, allInterviews } from '../aiinfra/content';
import { guideUrl } from '../aiinfra/metadata';
import { getTabForPath } from './sidebarData';
import { ThemeToggle } from './ThemeToggle';

interface SearchResult {
  label: string;
  to: string;
  kind: string;
}

interface NavItem {
  to: string;
  label: string;
  end?: boolean;
  /** 按 Tab 判断高亮：匹配 llm/deepinfer/auto 整个模块范围 */
  tab?: 'llm' | 'deepinfer' | 'auto';
}

const navItems: NavItem[] = [
  { to: '/aiinfra', label: '知识库', end: true },
  { to: '/aiinfra/prerequisites', label: '前置知识' },
  { to: '/aiinfra/cuda', label: 'CUDA' },
  { to: '/aiinfra/inference', label: '推理优化' },
  { to: '/aiinfra/distributed', label: '分布式' },
  { to: '/aiinfra/interview', label: '面试宝典' },
  { to: '/overview', label: 'LLM推理', tab: 'llm' },
  { to: '/deepinfer/index', label: 'DeepInfer', tab: 'deepinfer' },
  { to: '/auto-drive/overview', label: '自动驾驶', tab: 'auto' },
];

/** 顶部导航高亮判断：模块项按 Tab（覆盖整个模块范围），其余按路径前缀匹配。 */
function isNavItemActive(item: NavItem, pathname: string): boolean {
  const path = decodeURIComponent(pathname);
  if (item.tab) {
    // 首页属于全站落地页，不归属任一模块，不高亮
    if (path === '/') return false;
    return getTabForPath(path) === item.tab;
  }
  if (item.end) return path === item.to;
  return path === item.to || path.startsWith(item.to.replace(/\/$/, '') + '/');
}

/** 吸顶玻璃态顶部导航：品牌 + 模块链接 + 全站搜索 + 明暗切换 + GitHub */
export function TopNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [q, setQ] = useState('');
  const [focused, setFocused] = useState(false);

  // 路由变化时清空搜索词并收起下拉（渲染期同步，避免 effect 内 setState 级联渲染）。
  const [prevPath, setPrevPath] = useState('');
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setQ('');
    setFocused(false);
  }

  const results = useMemo<SearchResult[]>(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    const fromGuides = allGuides
      .filter((g) => g.meta.title.toLowerCase().includes(query))
      .map((g) => ({ label: g.meta.title, to: guideUrl(g.meta.category, g.id), kind: '📖' }));
    const fromInterviews = allInterviews
      .filter((i) => i.meta.title.toLowerCase().includes(query))
      .map((i) => ({ label: i.meta.title, to: `/aiinfra/interview/${i.id}`, kind: '🎯' }));
    return [...fromGuides, ...fromInterviews].slice(0, 8);
  }, [q]);

  const go = (to: string) => {
    navigate(to);
    setQ('');
    setFocused(false);
  };

  const showDropdown = focused && results.length > 0;

  return (
    <header className="topnav">
      <div className="topnav-inner">
        {/* 品牌 → AI Infra 知识库首页（与顶部「知识库」同页） */}
        <Link to="/aiinfra" className="topnav-brand" title="AI Infra 知识库">
          <span className="topnav-brand-strong">AI Infra</span>
          <span className="topnav-brand-grad">知识库</span>
        </Link>

        {/* 模块链接 */}
        <nav className="topnav-links" aria-label="主导航">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isNavItemActive(item, location.pathname) ? 'page' : undefined}
              className={`topnav-link ${isNavItemActive(item, location.pathname) ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 搜索 + 工具 */}
        <div className="topnav-tools">
          <div className="topnav-search" onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 120)}>
            <input
              type="search"
              className="topnav-search-input"
              placeholder="搜索教程 / 面试题…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="全站搜索"
            />
            {showDropdown && (
              <div className="topnav-search-results">
                {results.map((r) => (
                  <button
                    key={r.to}
                    type="button"
                    className="topnav-search-result"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => go(r.to)}
                  >
                    <span style={{ opacity: 0.7, marginRight: 6 }}>{r.kind}</span>
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <ThemeToggle />
          <a
            href="https://github.com/caomaolufei/AIInfraGuide"
            target="_blank"
            rel="noopener noreferrer"
            className="topnav-btn"
            title="GitHub"
            aria-label="GitHub"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
