import { Link } from 'react-router-dom';

/** AIInfra 404 提示：路由存在但内容找不到 */
export function NotFoundHint() {
  return (
    <div className="prose max-w-none" style={{ textAlign: 'center', padding: '60px 0' }}>
      <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
      <h2 style={{ fontSize: '1.4rem' }}>内容不存在</h2>
      <p style={{ color: 'var(--vp-c-text-2)' }}>该页面可能在源站被移动或删除。</p>
      <p style={{ marginTop: 24 }}>
        <Link to="/aiinfra" className="tag tag-accent no-underline" style={{ padding: '10px 24px' }}>
          ← 返回知识库首页
        </Link>
      </p>
    </div>
  );
}
