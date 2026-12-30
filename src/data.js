import susanPortrait from './assets/images/reviewer_susan_smith_1798631078084.jpg';
import annaPortrait from './assets/images/reviewer_anna_johnson_1798631078353.jpg';
import peterPortrait from './assets/images/reviewer_peter_jones_1798631079460.jpg';
import billPortrait from './assets/images/reviewer_bill_anderson_1798631079133.jpg';

export const STORAGE_KEY = 'reviews_manager_items_v1';

export const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Susan Smith',
    job: 'Web Developer',
    rating: 5,
    date: '2026-03-18',
    image: susanPortrait,
    text:
      'Switching our component library cut our release cycle in half. The accessibility defaults and keyboard navigation worked out of the box, letting our frontend team ship twice as fast without sacrificing polish.',
  },
  {
    id: 'rev-2',
    name: 'Anna Johnson',
    job: 'Web Designer',
    rating: 5,
    date: '2026-02-27',
    image: annaPortrait,
    text:
      'Rarely do engineering tools respect typographic spacing and visual rhythm this well. Reviewing prototypes with clients feels effortless, and every layout token stays consistent across breakpoints.',
  },
  {
    id: 'rev-3',
    name: 'Peter Jones',
    job: 'Engineering Intern',
    rating: 4,
    date: '2026-01-19',
    image: peterPortrait,
    text:
      'Joining a fast-moving codebase was intimidating at first, but the clear documentation and predictable state patterns helped me ship my first production feature during week one. A few advanced shortcuts took practice.',
  },
  {
    id: 'rev-4',
    name: 'Bill Anderson',
    job: 'VP of Product',
    rating: 5,
    date: '2025-12-08',
    image: billPortrait,
    text:
      'Customer satisfaction scores climbed 28% in the quarter after rollout. Having structured feedback, verified ratings, and direct team attribution in one workspace transformed how we prioritize roadmap bets.',
  },
  {
    id: 'rev-5',
    name: 'Elena Martinez',
    job: 'QA Lead',
    rating: 3,
    date: '2025-11-14',
    image: '',
    text:
      'Solid foundation for collecting structured customer quotes and tracking sentiment trends. Bulk export and keyboard filtering save our triage team hours each week, though custom role grouping would be a welcome next step.',
  },
];

export function loadReviews() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_REVIEWS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_REVIEWS;
    return parsed.map((item, idx) => ({
      id: String(item.id || `rev-loaded-${idx}`),
      name: String(item.name || 'Anonymous'),
      job: String(item.job || 'Reviewer'),
      rating: Math.min(5, Math.max(1, Number(item.rating) || 5)),
      date: item.date || new Date().toISOString().slice(0, 10),
      image: typeof item.image === 'string' ? item.image : '',
      text: String(item.text || ''),
    }));
  } catch {
    return DEFAULT_REVIEWS;
  }
}

export function saveReviews(reviews) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors in restricted browser modes
  }
}

export function formatReviewDate(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getInitials(name) {
  const tokens = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (tokens.length === 0) return 'RV';
  if (tokens.length === 1) return tokens[0].slice(0, 2).toUpperCase();
  return (tokens[0][0] + tokens[tokens.length - 1][0]).toUpperCase();
}
