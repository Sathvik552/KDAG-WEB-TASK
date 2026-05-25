import React from 'react';
import './FilterPanel.css';

function FilterPanel({ allDomains, allTags, selectedDomains, selectedTags, onDomainChange, onTagChange, onClearAll }) {
  const hasActiveFilters = selectedDomains.length > 0 || selectedTags.length > 0;

  const toggleDomain = (domain) => {
    if (selectedDomains.includes(domain)) {
      onDomainChange(selectedDomains.filter(d => d !== domain));
    } else {
      onDomainChange([...selectedDomains, domain]);
    }
  };

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      onTagChange(selectedTags.filter(t => t !== tag));
    } else {
      onTagChange([...selectedTags, tag]);
    }
  };

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <span className="filter-title">Filters</span>
        {hasActiveFilters && (
          <button className="clear-filters-btn" onClick={onClearAll}>
            Clear all
          </button>
        )}
      </div>

      {/* Domain Filters */}
      <div className="filter-section">
        <p className="filter-label">Domain</p>
        <div className="filter-chips">
          {allDomains.map(domain => (
            <button
              key={domain}
              className={`filter-chip ${selectedDomains.includes(domain) ? 'active' : ''}`}
              onClick={() => toggleDomain(domain)}
            >
              {domain}
              {selectedDomains.includes(domain) && <span className="chip-check">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Tag Filters */}
      <div className="filter-section">
        <p className="filter-label">Tags</p>
        <div className="filter-chips">
          {allTags.map(tag => (
            <button
              key={tag}
              className={`filter-chip filter-chip--tag ${selectedTags.includes(tag) ? 'active' : ''}`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
              {selectedTags.includes(tag) && <span className="chip-check">✓</span>}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default FilterPanel;
