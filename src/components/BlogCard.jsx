import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BlogCard.css';

const DOMAIN_COLORS = {
  'Data Science': { bg: '#eff6ff', color: '#1d4ed8', dark_bg: '#1e2a4a', dark_color: '#93c5fd' },
  'Technology':   { bg: '#f0fdf4', color: '#15803d', dark_bg: '#1a2e22', dark_color: '#86efac' },
  'Finance':      { bg: '#fefce8', color: '#a16207', dark_bg: '#2a2410', dark_color: '#fde047' },
  'Sports':       { bg: '#fff7ed', color: '#c2410c', dark_bg: '#2a1a0e', dark_color: '#fdba74' },
};

function BlogCard({ post, index }) {
  const navigate = useNavigate();

  const domainStyle = DOMAIN_COLORS[post.domain] || {
    bg: '#f5f5f4', color: '#57534e', dark_bg: '#1e1b18', dark_color: '#a8a29e'
  };

  const formattedDate = new Date(post.date).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric'
  });

  return (
    <article
      className="blog-card fade-in-up"
      style={{ animationDelay: `${index * 0.06}s` }}
      onClick={() => navigate(`/blog/${post.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/blog/${post.id}`)}
      aria-label={`Read ${post.title}`}
    >
      <div className="card-header">
        <span
          className="card-domain"
          style={{ '--domain-bg': domainStyle.bg, '--domain-color': domainStyle.color }}
        >
          {post.domain}
        </span>
        <span className="card-date">{formattedDate}</span>
      </div>

      <h2 className="card-title">{post.title}</h2>
      <p className="card-summary">{post.summary}</p>

      <div className="card-footer">
        <div className="card-author">
          <span className="author-avatar">
            {post.author.charAt(0)}
          </span>
          <span className="author-name">{post.author}</span>
        </div>

        <div className="card-tags">
          {post.tags.slice(0, 2).map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
          {post.tags.length > 2 && (
            <span className="tag tag-more">+{post.tags.length - 2}</span>
          )}
        </div>
      </div>

      <div className="card-read-more">
        Read more <span>→</span>
      </div>
    </article>
  );
}

export default BlogCard;
