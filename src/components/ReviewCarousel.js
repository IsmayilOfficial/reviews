import React, { useState, useEffect, useCallback } from 'react';
import {
  FaChevronLeft,
  FaChevronRight,
  FaQuoteRight,
  FaPlay,
  FaPause,
  FaRandom,
  FaEdit,
  FaTrash,
} from 'react-icons/fa';
import Avatar from './Avatar';
import StarRating from './StarRating';
import { formatReviewDate } from '../data';

const ReviewCarousel = ({
  reviews,
  activeIndex,
  onSelectIndex,
  isModalOpen,
  onEdit,
  onDelete,
}) => {
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const count = reviews.length;
  const safeIndex = count > 0 ? Math.min(activeIndex, count - 1) : 0;
  const current = reviews[safeIndex];

  const wrapIndex = useCallback(
    (next) => {
      if (count <= 0) return 0;
      if (next >= count) return 0;
      if (next < 0) return count - 1;
      return next;
    },
    [count]
  );

  const handleNext = useCallback(() => {
    setConfirmDeleteId(null);
    onSelectIndex(wrapIndex(safeIndex + 1));
  }, [onSelectIndex, safeIndex, wrapIndex]);

  const handlePrev = useCallback(() => {
    setConfirmDeleteId(null);
    onSelectIndex(wrapIndex(safeIndex - 1));
  }, [onSelectIndex, safeIndex, wrapIndex]);

  const handleRandom = () => {
    if (count <= 1) return;
    setConfirmDeleteId(null);
    let randomIndex = Math.floor(Math.random() * count);
    if (randomIndex === safeIndex) {
      randomIndex = wrapIndex(safeIndex + 1);
    }
    onSelectIndex(randomIndex);
  };

  useEffect(() => {
    if (!isAutoPlaying || isHovered || isModalOpen || count <= 1) return undefined;
    const intervalId = setInterval(() => {
      onSelectIndex(wrapIndex(safeIndex + 1));
    }, 4500);
    return () => clearInterval(intervalId);
  }, [isAutoPlaying, isHovered, isModalOpen, count, safeIndex, wrapIndex, onSelectIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isModalOpen || count <= 1) return;
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, count, handlePrev, handleNext]);

  useEffect(() => {
    setConfirmDeleteId(null);
  }, [safeIndex, count]);

  if (!current) return null;

  return (
    <div
      className="carousel-stage"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article className="review review-spotlight" key={current.id}>
        <div className="review-card-top">
          <span className="review-index-counter tabular-nums">
            {safeIndex + 1} / {count}
          </span>
          <div className="review-card-actions">
            {confirmDeleteId === current.id ? (
              <div className="inline-confirm" role="group" aria-label="Confirm delete">
                <span className="inline-confirm-text">Delete review?</span>
                <button
                  type="button"
                  className="btn-danger-sm"
                  onClick={() => {
                    onDelete(current.id);
                    setConfirmDeleteId(null);
                  }}
                >
                  Delete
                </button>
                <button
                  type="button"
                  className="btn-ghost-sm"
                  onClick={() => setConfirmDeleteId(null)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  className="card-action-btn"
                  onClick={() => onEdit(current)}
                  aria-label={`Edit review by ${current.name}`}
                >
                  <FaEdit aria-hidden="true" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  className="card-action-btn card-action-btn--danger"
                  onClick={() => setConfirmDeleteId(current.id)}
                  aria-label={`Delete review by ${current.name}`}
                >
                  <FaTrash aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </>
            )}
          </div>
        </div>

        <Avatar
          src={current.image}
          name={current.name}
          size="lg"
          showQuote
          quoteIcon={<FaQuoteRight />}
        />

        <h3 className="author">{current.name}</h3>

        <div className="review-meta-line">
          <span className="job">{current.job}</span>
          {current.date && (
            <>
              <span className="meta-sep" aria-hidden="true">
                ·
              </span>
              <time dateTime={current.date} className="review-date tabular-nums">
                {formatReviewDate(current.date)}
              </time>
            </>
          )}
        </div>

        <div className="spotlight-rating">
          <StarRating rating={current.rating} size="md" showNumeric />
        </div>

        <p className="info">{current.text}</p>

        <div className="carousel-controls">
          <div className="button-container">
            <button
              type="button"
              className="prev-btn"
              onClick={handlePrev}
              disabled={count <= 1}
              aria-label="Previous review"
            >
              <FaChevronLeft />
            </button>

            <div className="progress-dots" role="tablist" aria-label="Review slides">
              {reviews.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  aria-label={`Show review ${idx + 1} by ${item.name}`}
                  className={`progress-dot ${idx === safeIndex ? 'is-active' : ''}`}
                  onClick={() => {
                    setConfirmDeleteId(null);
                    onSelectIndex(idx);
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              className="next-btn"
              onClick={handleNext}
              disabled={count <= 1}
              aria-label="Next review"
            >
              <FaChevronRight />
            </button>
          </div>

          <div className="carousel-secondary-actions">
            <button
              type="button"
              className="random-btn"
              onClick={handleRandom}
              disabled={count <= 1}
            >
              <FaRandom aria-hidden="true" />
              <span>Surprise Me</span>
            </button>

            <button
              type="button"
              className={`autoplay-btn ${isAutoPlaying ? 'is-active' : ''}`}
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              disabled={count <= 1}
              aria-pressed={isAutoPlaying}
            >
              {isAutoPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
              <span>
                {isAutoPlaying
                  ? isHovered
                    ? 'Paused on Hover'
                    : 'Pause Auto-Play'
                  : 'Auto-Play'}
              </span>
            </button>
          </div>
        </div>

        <p className="keyboard-hint">
          Use left and right arrow keys to browse reviews
        </p>
      </article>
    </div>
  );
};

export default ReviewCarousel;
