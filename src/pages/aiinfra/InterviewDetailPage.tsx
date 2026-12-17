import { Link, useParams } from 'react-router-dom';
import { getInterview } from '../../aiinfra/content';
import { TIER_META } from '../../aiinfra/metadata';
import { MarkdownView } from '../../components/MarkdownView';
import { NotFoundHint } from './NotFoundHint';

function formatDate(date?: string): string {
  if (!date) return '';
  return date.slice(0, 10);
}

export function InterviewDetailPage() {
  const { id } = useParams<{ id: string }>();
  const interview = id ? getInterview(id) : undefined;

  if (!interview) return <NotFoundHint />;

  const tier = TIER_META[interview.meta.tier];
  const tierColor = tier?.color ?? '#6B7280';

  return (
    <div className="prose max-w-none">
      <Link
        to="/aiinfra/interview"
        className="no-underline"
        style={{ fontSize: '0.82rem', color: 'var(--vp-c-text-3)' }}
      >
        ← 返回面试宝典
      </Link>

      <div className="flex items-center gap-3 flex-wrap" style={{ margin: '14px 0 16px' }}>
        <span
          className="tag no-underline"
          style={{ borderColor: `${tierColor}55`, color: tierColor, background: `${tierColor}14`, fontSize: '0.72rem' }}
        >
          {interview.meta.tier in TIER_META ? tier?.label : interview.meta.tier}
        </span>
        <span className="tag" style={{ fontSize: '0.72rem' }}>{interview.meta.company}</span>
        {interview.meta.interviewType && (
          <span className="tag" style={{ fontSize: '0.72rem' }}>{interview.meta.interviewType}</span>
        )}
        {interview.meta.round && (
          <span style={{ fontSize: '0.8rem', color: 'var(--vp-c-text-3)' }}>{interview.meta.round}</span>
        )}
      </div>

      <h1 style={{ fontSize: '1.7rem', margin: '0 0 12px' }}>{interview.meta.title}</h1>
      <div className="page-meta" style={{ marginBottom: 8 }}>
        {interview.meta.pubDate && <span className="page-meta-item">📅 {formatDate(interview.meta.pubDate)}</span>}
        {interview.meta.tags.length > 0 && (
          <span className="page-meta-item">🏷️ {interview.meta.tags.join(' · ')}</span>
        )}
      </div>
      {interview.meta.description && (
        <p style={{ color: 'var(--vp-c-text-3)', fontSize: '0.9rem', margin: '0 0 24px' }}>
          {interview.meta.description}
        </p>
      )}

      <MarkdownView source={interview.body} />
    </div>
  );
}
