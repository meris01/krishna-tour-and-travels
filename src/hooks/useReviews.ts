import { useState, useEffect } from 'react';

export interface Review {
  id: string;
  name: string;
  email?: string;
  content: string;
  rating: number;
  createdAt: string;
}

const defaultReviews: Review[] = [];

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('krishna_reviews');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews(parsed);
          return;
        }
      } catch (e) {
        console.error(e);
      }
    }
    setReviews(defaultReviews);
    localStorage.setItem('krishna_reviews', JSON.stringify(defaultReviews));
  }, []);

  const addReview = (review: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview = {
      ...review,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('krishna_reviews', JSON.stringify(updated));
  };

  // Only show reviews with 4 or 5 stars on the home page, up to 6 latest reviews
  const topReviews = reviews.filter(r => r.rating >= 4).slice(0, 6);

  return { reviews, topReviews, addReview };
}
