import React, { useState, useEffect } from 'react';
import { getInitials } from '../data';

const Avatar = ({ src, name, size = 'lg', showQuote = false, quoteIcon = null }) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const showImage = Boolean(src && src.trim() && !hasError);
  const initials = getInitials(name);

  if (size === 'sm') {
    return (
      <div className="grid-avatar-wrap">
        {showImage ? (
          <img
            src={src}
            alt={name}
            className="grid-avatar-img"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="grid-avatar-fallback" aria-label={name}>
            {initials}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="img-container">
      {showImage ? (
        <img
          src={src}
          alt={name}
          className="person-img"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="person-img-fallback" aria-label={name}>
          <span>{initials}</span>
        </div>
      )}
      {showQuote && quoteIcon && (
        <span className="quote-icon" aria-hidden="true">
          {quoteIcon}
        </span>
      )}
    </div>
  );
};

export default Avatar;
