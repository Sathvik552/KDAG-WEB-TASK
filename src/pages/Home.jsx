import React, { useState, useMemo } from 'react';
import BlogCard from '../components/BlogCard';
import FilterPanel from '../components/FilterPanel';
import blogsData from '../data/data.json';
import './Home.css';

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomains, setSelectedDomains] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Derive unique domains and tags from all posts
  const allDomains = useMemo(() => {
    return [...new Set(blogsData.map(b => b.domain))].sort();
  }, []);

  const allTags = useMemo(() => {
    return [...new Set(blogsData.flatMap(b => b.tags))].sort();
  }, []);

  // Filter posts based on all active criteria
  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return blogsData.filter(post => {
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query);

      const matchesDomain =
        selectedDomains.length === 0 ||
        selectedDomains.includes(post.domain);

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.some(tag => post.tags.includes(tag));

      return matchesSearch && matchesDomain && matchesTags;
    });
  }, [searchQuery, selectedDomains, selectedTags]);

  const activeFilterCount = selectedDomains.length + selectedTags.length;

  const clearAll = () => {
    setSelectedDomains([]);
    setSelectedTags([]);
  };

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero fade-in">
        <div className="hero-inner">
          <p className="hero-eyebrow">✦ Explore Ideas</p>
          <h1 className="hero-title">
            Discover Articles<br />
            Worth Reading
          </h1>
          <p className="hero-subtitle">
            Hand-picked posts on Data Science, Technology, Finance, Sports and more —
            curated for curious minds.
          </p>

          {/* Search Bar */}
          <div className="search-wrapper">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search by title or author…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              aria-label="Search blog posts"
            />
            {searchQuery && (
              <button
                className="search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Content Area */}
      <div className="content-area">
        {/* Mobile filter toggle */}
        <div className="mobile-filter-toggle">
          <button
            className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(f => !f)}
          >
            ⊞ Filters
            {activeFilterCount > 0 && (
              <span className="filter-badge">{activeFilterCount}</span>
            )}
          </button>
          <p className="results-count">
            {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="layout-grid">
          {/* Sidebar Filters — always shown on desktop, toggled on mobile */}
          <div className={`sidebar ${showFilters ? 'sidebar--open' : ''}`}>
            <FilterPanel
              allDomains={allDomains}
              allTags={allTags}
              selectedDomains={selectedDomains}
              selectedTags={selectedTags}
              onDomainChange={setSelectedDomains}
              onTagChange={setSelectedTags}
              onClearAll={clearAll}
            />
          </div>

          {/* Blog Grid */}
          <section className="blog-grid-section">
            <div className="results-bar">
              <p className="results-count desktop-only">
                {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
                {(searchQuery || activeFilterCount > 0) && ' found'}
              </p>

              {/* Active filter pills */}
              {activeFilterCount > 0 && (
                <div className="active-filters">
                  {selectedDomains.map(d => (
                    <span key={d} className="active-filter-pill">
                      {d}
                      <button onClick={() => setSelectedDomains(prev => prev.filter(x => x !== d))}>✕</button>
                    </span>
                  ))}
                  {selectedTags.map(t => (
                    <span key={t} className="active-filter-pill">
                      #{t}
                      <button onClick={() => setSelectedTags(prev => prev.filter(x => x !== t))}>✕</button>
                    </span>
                  ))}
                  <button className="clear-all-inline" onClick={clearAll}>Clear all</button>
                </div>
              )}
            </div>

            {filteredPosts.length > 0 ? (
              <div className="blog-grid">
                {filteredPosts.map((post, i) => (
                  <BlogCard key={post.id} post={post} index={i} />
                ))}
              </div>
            ) : (
              <div className="empty-state fade-in">
                <p className="empty-icon">◎</p>
                <h3>No posts found</h3>
                <p>Try adjusting your search or clearing the filters.</p>
                <button className="empty-cta" onClick={() => { setSearchQuery(''); clearAll(); }}>
                  Reset everything
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default Home;
