import React, { useState, useEffect, useMemo } from 'react';
import {
  FaPlus,
  FaSearch,
  FaThLarge,
  FaRegSquare,
  FaUndo,
} from 'react-icons/fa';
import {
  DEFAULT_REVIEWS,
  loadReviews,
  saveReviews,
} from './data';
import StarRating from './components/StarRating';
import ReviewCarousel from './components/ReviewCarousel';
import ReviewGrid from './components/ReviewGrid';
import ReviewModal from './components/ReviewModal';

function App() {
  const [reviews, setReviews] = useState(() => loadReviews());
  const [viewMode, setViewMode] = useState('carousel');
  const [activeIndex, setActiveIndex] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReview, setEditingReview] = useState(null);

  useEffect(() => {
    saveReviews(reviews);
  }, [reviews]);

  const roles = useMemo(() => {
    const unique = Array.from(
      new Set(reviews.map((item) => item.job.trim()).filter(Boolean))
    );
    return unique.sort((a, b) => a.localeCompare(b));
  }, [reviews]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = reviews.filter((item) => {
      if (q) {
        const matchesText =
          item.name.toLowerCase().includes(q) ||
          item.job.toLowerCase().includes(q) ||
          item.text.toLowerCase().includes(q);
        if (!matchesText) return false;
      }

      if (ratingFilter === '5' && item.rating !== 5) return false;
      if (ratingFilter === '4plus' && item.rating < 4) return false;
      if (ratingFilter === '3below' && item.rating > 3) return false;

      if (roleFilter !== 'all' && item.job.trim() !== roleFilter) {
        return false;
      }

      return true;
    });

    return filtered.slice().sort((a, b) => {
      if (sortBy === 'newest') {
        return (b.date || '').localeCompare(a.date || '');
      }
      if (sortBy === 'oldest') {
        return (a.date || '').localeCompare(b.date || '');
      }
      if (sortBy === 'highest') {
        if (b.rating !== a.rating) return b.rating - a.rating;
        return (b.date || '').localeCompare(a.date || '');
      }
      if (sortBy === 'lowest') {
        if (a.rating !== b.rating) return a.rating - b.rating;
        return (b.date || '').localeCompare(a.date || '');
      }
      return 0;
    });
  }, [reviews, searchQuery, ratingFilter, roleFilter, sortBy]);

  useEffect(() => {
    if (filteredReviews.length === 0) {
      setActiveIndex(0);
    } else if (activeIndex >= filteredReviews.length) {
      setActiveIndex(filteredReviews.length - 1);
    }
  }, [filteredReviews.length, activeIndex]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || ratingFilter !== 'all' || roleFilter !== 'all';

  const isModifiedFromDefault = useMemo(() => {
    return JSON.stringify(reviews) !== JSON.stringify(DEFAULT_REVIEWS);
  }, [reviews]);

  const clearFilters = () => {
    setSearchQuery('');
    setRatingFilter('all');
    setRoleFilter('all');
    setActiveIndex(0);
  };

  const openCreateModal = () => {
    setEditingReview(null);
    setIsModalOpen(true);
  };

  const openEditModal = (review) => {
    setEditingReview(review);
    setIsModalOpen(true);
  };

  const handleSaveReview = (savedReview) => {
    if (editingReview) {
      setReviews((prev) =>
        prev.map((item) => (item.id === savedReview.id ? savedReview : item))
      );
    } else {
      setReviews((prev) => [savedReview, ...prev]);
      clearFilters();
      setSortBy('newest');
      setActiveIndex(0);
    }
    setIsModalOpen(false);
    setEditingReview(null);
  };

  const handleDeleteReview = (reviewId) => {
    setReviews((prev) => prev.filter((item) => item.id !== reviewId));
  };

  const handleResetDefaults = () => {
    setReviews(DEFAULT_REVIEWS);
    clearFilters();
    setSortBy('newest');
  };

  const handleFocusInCarousel = (index) => {
    setActiveIndex(index);
    setViewMode('carousel');
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <a
          href="#reviews-stage"
          className="brand-wordmark"
          onClick={(e) => {
            e.preventDefault();
            setViewMode('carousel');
          }}
        >
          Our Reviews
        </a>

        <nav className="top-nav" aria-label="Review views">
          <button
            type="button"
            className={`nav-link-btn ${viewMode === 'carousel' ? 'is-active' : ''}`}
            onClick={() => setViewMode('carousel')}
          >
            Spotlight
          </button>
          <button
            type="button"
            className={`nav-link-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            All Reviews
          </button>
        </nav>

        <div className="top-bar-cta">
          <button
            type="button"
            className="btn-primary"
            onClick={openCreateModal}
          >
            <FaPlus aria-hidden="true" />
            <span>Write a Review</span>
          </button>
        </div>
      </header>

      <main id="reviews-stage" className="workspace-main">
        <section className="summary-header" aria-label="Reviews summary">
          <div className="summary-title-block">
            <h1>Customer Reviews</h1>
            <div className="underline" />
            <p className="summary-lead">
              Verified feedback from product builders, designers, and engineering teams.
            </p>
          </div>

          <div className="summary-metrics">
            <div className="metric-block">
              <span className="metric-value tabular-nums">
                {reviews.length > 0 ? averageRating.toFixed(1) : '0.0'}
              </span>
              <div className="metric-detail">
                <StarRating rating={Math.round(averageRating)} size="sm" />
                <span className="metric-caption tabular-nums">
                  Average across {reviews.length}{' '}
                  {reviews.length === 1 ? 'review' : 'reviews'}
                </span>
              </div>
            </div>

            {isModifiedFromDefault && (
              <button
                type="button"
                className="reset-defaults-btn"
                onClick={handleResetDefaults}
              >
                <FaUndo aria-hidden="true" />
                <span>Restore Samples</span>
              </button>
            )}
          </div>
        </section>

        <section className="toolbar" aria-label="Filter and sort reviews">
          <div className="toolbar-controls">
            <div className="search-input-wrap">
              <FaSearch className="search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search by name, role, or keyword"
                aria-label="Search reviews"
              />
            </div>

            <div className="filter-selects">
              <select
                value={ratingFilter}
                onChange={(e) => {
                  setRatingFilter(e.target.value);
                  setActiveIndex(0);
                }}
                aria-label="Filter by star rating"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars Only</option>
                <option value="4plus">4+ Stars</option>
                <option value="3below">3 Stars & Below</option>
              </select>

              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setActiveIndex(0);
                }}
                aria-label="Filter by role"
              >
                <option value="all">All Roles</option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value);
                  setActiveIndex(0);
                }}
                aria-label="Sort reviews"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Rated</option>
                <option value="lowest">Lowest Rated</option>
              </select>
            </div>
          </div>

          <div className="toolbar-right">
            <span className="results-count tabular-nums">
              Showing {filteredReviews.length} of {reviews.length}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                className="clear-filters-btn"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            )}

            <div className="segmented-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className={`segmented-btn ${viewMode === 'carousel' ? 'is-active' : ''}`}
                onClick={() => setViewMode('carousel')}
                aria-pressed={viewMode === 'carousel'}
              >
                <FaRegSquare aria-hidden="true" />
                <span>Spotlight</span>
              </button>
              <button
                type="button"
                className={`segmented-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
              >
                <FaThLarge aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </section>

        {reviews.length === 0 ? (
          <section className="empty-state">
            <h2>No reviews saved yet</h2>
            <p>
              Add a new testimonial to start building your review collection, or restore the sample set.
            </p>
            <div className="empty-state-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={openCreateModal}
              >
                Write First Review
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleResetDefaults}
              >
                Restore Sample Reviews
              </button>
            </div>
          </section>
        ) : filteredReviews.length === 0 ? (
          <section className="empty-state">
            <h2>No matching reviews</h2>
            <p>
              Try broadening your search keywords, rating filter, or role selection.
            </p>
            <div className="empty-state-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={clearFilters}
              >
                Clear All Filters
              </button>
            </div>
          </section>
        ) : viewMode === 'carousel' ? (
          <ReviewCarousel
            reviews={filteredReviews}
            activeIndex={activeIndex}
            onSelectIndex={setActiveIndex}
            isModalOpen={isModalOpen}
            onEdit={openEditModal}
            onDelete={handleDeleteReview}
          />
        ) : (
          <ReviewGrid
            reviews={filteredReviews}
            onEdit={openEditModal}
            onDelete={handleDeleteReview}
            onFocusCarousel={handleFocusInCarousel}
          />
        )}
      </main>

      <ReviewModal
        isOpen={isModalOpen}
        initialReview={editingReview}
        onClose={() => {
          setIsModalOpen(false);
          setEditingReview(null);
        }}
        onSave={handleSaveReview}
      />
    </div>
  );
}

export default App;
