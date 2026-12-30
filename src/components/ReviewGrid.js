import React, { useState } from 'react';
import { FaEdit, FaTrash, FaExpandAlt } from 'react-icons/fa';
import Avatar from './Avatar';
import StarRating from './StarRating';
import { formatReviewDate } from '../data';

const ReviewGrid = ({ reviews, onEdit, onDelete, onFocusCarousel }) => {
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  return (
    <div className="reviews-grid">
      {reviews.map((review, index) => (
        <article className="grid-review-card" key={review.id}>
          <div className="grid-card-header">
            <div className="grid-author-group">
              <Avatar src={review.image} name={review.name} size="sm" />
              <div className="grid-author-info">
                <h3 className="grid-author-name">{review.name}</h3>
                <div className="grid-meta-line">
                  <span>{review.job}</span>
                  {review.date && (
                    <>
                      <span className="meta-sep" aria-hidden="true">
                        ·
                      </span>
                      <time dateTime={review.date} className="tabular-nums">
                        {formatReviewDate(review.date)}
                      </time>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="grid-card-rating">
              <StarRating rating={review.rating} size="sm" showNumeric />
            </div>
          </div>

          <p className="grid-review-text">{review.text}</p>

          <div className="grid-card-footer">
            <button
              type="button"
              className="card-action-btn"
              onClick={() => onFocusCarousel(index)}
            >
              <FaExpandAlt aria-hidden="true" />
              <span>Spotlight</span>
            </button>

            <div className="grid-card-mutations">
              {confirmDeleteId === review.id ? (
                <div className="inline-confirm" role="group" aria-label="Confirm delete">
                  <button
                    type="button"
                    className="btn-danger-sm"
                    onClick={() => {
                      onDelete(review.id);
                      setConfirmDeleteId(null);
                    }}
                  >
                    Confirm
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
                    onClick={() => onEdit(review)}
                    aria-label={`Edit review by ${review.name}`}
                  >
                    <FaEdit aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    className="card-action-btn card-action-btn--danger"
                    onClick={() => setConfirmDeleteId(review.id)}
                    aria-label={`Delete review by ${review.name}`}
                  >
                    <FaTrash aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ReviewGrid;
