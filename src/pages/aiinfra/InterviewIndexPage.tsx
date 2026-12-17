import { Link } from 'react-router-dom';
import { allInterviews, groupInterviewsByCompany } from '../../aiinfra/content';

export function InterviewIndexPage() {
  const tiers = groupInterviewsByCompany();
  const companyCount = new Set(allInterviews.map((i) => i.meta.company)).size;

  return (
    <div className="prose max-w-none">
      <h1 style={{ fontSize: '1.9rem', margin: '0 0 8px' }}>🎯 面试宝典</h1>
      <p style={{ color: 'var(--vp-c-text-3)', margin: '0 0 28px', fontSize: '0.9rem' }}>
        {allInterviews.length} 篇真实面试题 · {companyCount} 家公司 · 按公司分级整理
      </p>

      {tiers.map((tier) => (
        <section key={tier.tier} style={{ marginBottom: 40 }}>
          <div className="flex items-center gap-3" style={{ marginBottom: 16 }}>
            <span
              className="tag no-underline"
              style={{
                borderColor: `${tier.color}55`,
                color: tier.color,
                background: `${tier.color}14`,
                fontSize: '0.78rem',
              }}
            >
              {tier.label}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--vp-c-text-3)' }}>
              {tier.companies.reduce((n, c) => n + c.articles.length, 0)} 篇
            </span>
            <span style={{ flex: 1, height: 1, background: 'var(--vp-c-divider)' }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tier.companies.map((company) => (
              <div key={company.company} className="glass-card" style={{ padding: '18px 22px' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: 10 }}>
                  <span style={{ fontWeight: 600, color: 'var(--vp-c-text-1)', fontSize: '0.95rem' }}>
                    {company.company}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--vp-c-text-3)' }}>
                    {company.articles.length} 篇
                  </span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {company.articles.map((a) => (
                    <li key={a.id}>
                      <Link
                        to={`/aiinfra/interview/${a.id}`}
                        style={{ fontSize: '0.85rem', color: 'var(--vp-c-brand)', textDecoration: 'none' }}
                      >
                        {a.meta.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
