import React, { useState } from 'react';
import { FaStar, FaRegStar } from 'react-icons/fa';

const StarRating = ({
  rating,
  onChange = null,
  interactive = false,
  size = 'md',
  showNumeric = false,
}) => {
  const [hoverValue, setHoverValue] = useState(0);
  const activeValue = interactive && hoverValue > 0 ? hoverValue : rating;

  if (!interactive) {
    return (
      <div
        className={`star-rating star-rating--${size}`}
        aria-label={`${rating} out of 5 stars`}
        role="img"
      >
        <span className="star-icons" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((star) =>
            star <= rating ? (
              <FaStar key={star} className="star-filled" />
            ) : (
              <FaRegStar key={star} className="star-empty" />
            )
          )}
        </span>
        {showNumeric && (
          <span className="star-numeric tabular-nums">{rating.toFixed(1)}</span>
        )}
      </div>
    );
  }

  return (
    <div
      className="star-picker"
      role="radiogroup"
      aria-label="Review rating"
      onMouseLeave={() => setHoverValue(0)}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = star <= activeValue;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={rating === star}
            aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
            className={`star-picker-btn ${isFilled ? 'is-filled' : ''}`}
            onMouseEnter={() => setHoverValue(star)}
            onClick={() => onChange && onChange(star)}
          >
            {isFilled ? <FaStar /> : <FaRegStar />}
          </button>
        );
      })}
      <span className="star-picker-label tabular-nums">{rating} / 5</span>
    </div>
  );
};

export default StarRating;
