import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import blogsData from '../data/data.json';
import './BlogDetail.css';

// Very simple markdown-to-HTML renderer (headings, bold, code, lists)
function renderMarkdown(text) {
  const lines = text.split('\n');
  const html = [];
  let inCodeBlock = false;
  let codeBuffer = [];
  let inList = false;

  const closeList = () => {
    if (inList) {
      html.push('</ul>');
      inList = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code block
    if (line.startsWith('```')) {
      if (!inCodeBlock) {
        closeList();
        inCodeBlock = true;
        codeBuffer = [];
      } else {
        html.push(`<pre><code>${codeBuffer.join('\n').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`);
        inCodeBlock = false;
        codeBuffer = [];
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    // Headings
    if (line.startsWith('## ')) {
      closeList();
      html.push(`<h2>${escapeInline(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      closeList();
      html.push(`<h1>${escapeInline(line.slice(2))}</h1>`);
    } else if (line.startsWith('### ')) {
      closeList();
      html.push(`<h3>${escapeInline(line.slice(4))}</h3>`);
    }
    // Table row
    else if (line.startsWith('|')) {
      closeList();
      const cells = line.split('|').filter(c => c.trim() && !c.match(/^[-\s]+$/));
      if (cells.length > 0 && !line.replace(/\|/g, '').match(/^[\s-]+$/)) {
        const isHeader = i > 0 && lines[i - 1] && lines[i - 1].startsWith('#');
        const cellTag = isHeader ? 'th' : 'td';
        html.push(`<tr>${cells.map(c => `<${cellTag}>${escapeInline(c.trim())}</${cellTag}>`).join('')}</tr>`);
      }
    }
    // List item
    else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        html.push('<ul>');
        inList = true;
      }
      html.push(`<li>${parseInline(line.slice(2))}</li>`);
    }
    // Numbered list
    else if (/^\d+\.\s/.test(line)) {
      closeList();
      html.push(`<p>${parseInline(line)}</p>`);
    }
    // Empty line
    else if (!line.trim()) {
      closeList();
      html.push('');
    }
    // Normal paragraph
    else {
      closeList();
      html.push(`<p>${parseInline(line)}</p>`);
    }
  }

  closeList();

  // Wrap consecutive <tr> rows in a <table>
  const joined = html.join('\n');
  return joined.replace(/(<tr>[\s\S]*?<\/tr>\n?)+/g, match => `<div class="table-wrap"><table>${match}</table></div>`);
}

function escapeInline(str) {
  return str.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function parseInline(str) {
  return str
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogsData.find(b => b.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!post) {
    return (
      <div className="not-found fade-in">
        <p className="nf-icon">⊘</p>
        <h2>Post not found</h2>
        <p>This post doesn't exist or may have been removed.</p>
        <button onClick={() => navigate('/')} className="nf-btn">← Back to Home</button>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    <div className="detail-page fade-in">
      <div className="detail-container">
        {/* Post Header */}
        <header className="detail-header">
          <div className="detail-meta-top">
            <span className="detail-domain">{post.domain}</span>
            <span className="detail-date">{formattedDate}</span>
          </div>

          <h1 className="detail-title">{post.title}</h1>
          <p className="detail-summary">{post.summary}</p>

          <div className="detail-author-row">
            <span className="detail-avatar">{post.author.charAt(0)}</span>
            <div>
              <p className="detail-author-name">{post.author}</p>
              <p className="detail-author-label">Author</p>
            </div>
          </div>

          <div className="detail-tags">
            {post.tags.map(tag => (
              <span key={tag} className="detail-tag">#{tag}</span>
            ))}
          </div>
        </header>

        <div className="detail-divider" />

        {/* Post Content */}
        <article
          className="detail-content"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }}
        />

        {/* Footer Nav */}
        <div className="detail-footer">
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Back to all posts
          </button>
        </div>
      </div>
    </div>
  );
}

export default BlogDetail;
