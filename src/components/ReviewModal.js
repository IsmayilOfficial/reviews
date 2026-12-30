import React, { useState, useEffect, useRef } from 'react';
import { FaTimes } from 'react-icons/fa';
import StarRating from './StarRating';
import Avatar from './Avatar';

const getTodayIso = () => new Date().toISOString().slice(0, 10);

const ReviewModal = ({ isOpen, initialReview, onClose, onSave }) => {
  const isEditing = Boolean(initialReview);
  const [name, setName] = useState('');
  const [job, setJob] = useState('');
  const [rating, setRating] = useState(5);
  const [date, setDate] = useState(getTodayIso());
  const [image, setImage] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    if (initialReview) {
      setName(initialReview.name || '');
      setJob(initialReview.job || '');
      setRating(initialReview.rating || 5);
      setDate(initialReview.date || getTodayIso());
      setImage(initialReview.image || '');
      setText(initialReview.text || '');
    } else {
      setName('');
      setJob('');
      setRating(5);
      setDate(getTodayIso());
      setImage('');
      setText('');
    }
    setError('');
  }, [isOpen, initialReview]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      if (nameInputRef.current) nameInputRef.current.focus();
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedJob = job.trim();
    const trimmedText = text.trim();

    if (!trimmedName) {
      setError('Please enter the reviewer name.');
      return;
    }
    if (!trimmedJob) {
      setError('Please enter a role or title.');
      return;
    }
    if (trimmedText.length < 10) {
      setError('Please write at least 10 characters for the review.');
      return;
    }

    onSave({
      id: initialReview ? initialReview.id : `rev-${Date.now()}`,
      name: trimmedName,
      job: trimmedJob,
      rating,
      date: date || getTodayIso(),
      image: image.trim(),
      text: trimmedText,
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
      >
        <div className="modal-header">
          <div>
            <h2 id="review-modal-title" className="modal-title">
              {isEditing ? 'Edit Review' : 'Write a Review'}
            </h2>
            <p className="modal-subtitle">
              {isEditing
                ? 'Update reviewer details, rating, or testimonial copy.'
                : 'Share verified feedback and rate your experience.'}
            </p>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <div className="modal-preview-row">
            <Avatar src={image} name={name || 'New Reviewer'} size="sm" />
            <div className="modal-preview-meta">
              <span className="modal-preview-name">
                {name.trim() || 'Reviewer Preview'}
              </span>
              <span className="modal-preview-role">
                {job.trim() || 'Role or Title'}
              </span>
            </div>
          </div>

          <div className="form-grid-two">
            <div className="form-field">
              <label htmlFor="reviewer-name">Reviewer Name</label>
              <input
                ref={nameInputRef}
                id="reviewer-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Jordan Lee"
                maxLength={60}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="reviewer-job">Role / Title</label>
              <input
                id="reviewer-job"
                type="text"
                value={job}
                onChange={(e) => {
                  setJob(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Product Designer"
                maxLength={60}
                required
              />
            </div>
          </div>

          <div className="form-grid-two">
            <div className="form-field">
              <span className="field-label">Rating</span>
              <StarRating
                rating={rating}
                interactive
                onChange={(val) => setRating(val)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="review-date">Review Date</label>
              <input
                id="review-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="tabular-nums"
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="reviewer-image">
              Avatar Image URL <span className="field-optional">(optional)</span>
            </label>
            <input
              id="reviewer-image"
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Leave blank for an automatic initials avatar"
            />
          </div>

          <div className="form-field">
            <div className="field-label-row">
              <label htmlFor="review-text">Review</label>
              <span className="char-counter tabular-nums">
                {text.length} / 500
              </span>
            </div>
            <textarea
              id="review-text"
              rows={4}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError('');
              }}
              placeholder="What stood out about working with the product or team?"
              maxLength={500}
              required
            />
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Save Changes' : 'Publish Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReviewModal;
