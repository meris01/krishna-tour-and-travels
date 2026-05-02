import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Mail, MessageSquareText, Navigation, Star, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useReviews } from '../hooks/useReviews';

type ReviewForm = {
  name: string;
  email: string;
  content: string;
};

function formatReviewDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'Recent traveler';
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

export default function WriteReview() {
  const { reviews, addReview } = useReviews();
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState<ReviewForm>({ name: '', email: '', content: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const visibleRating = hoverRating || rating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (rating === 0) {
      alert('Please select a star rating');
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.content.trim()) {
      alert('Please fill in your name, email, and review');
      return;
    }

    addReview({
      name: formData.name.trim(),
      email: formData.email.trim(),
      content: formData.content.trim(),
      rating
    });

    setIsSubmitted(true);
    setFormData({ name: '', email: '', content: '' });
    setRating(0);
    setHoverRating(0);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid xl:grid-cols-[0.95fr_1.05fr] gap-10 items-start">
          <div className="xl:sticky xl:top-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-brand-navy rounded-[28px] text-white p-8 md:p-10 shadow-xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(198,156,109,0.24),_transparent_38%)]" />
              <div className="relative z-10">
                <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-3 block">Share Your Experience</span>
                <h1 className="text-4xl md:text-5xl font-serif leading-tight">Write a Review</h1>
                <p className="text-gray-300 mt-4 leading-relaxed">
                  Tell future travelers about your trip experience. A quick review helps build trust and shows the quality of service people can expect.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
                  <div className="bg-white/8 border border-white/10 rounded-2xl p-4">
                    <div className="text-2xl font-serif text-brand-gold">{reviews.length}</div>
                    <div className="text-xs uppercase tracking-widest text-gray-300">Reviews</div>
                  </div>
                  <div className="bg-white/8 border border-white/10 rounded-2xl p-4">
                    <div className="text-2xl font-serif text-brand-gold">
                      {reviews.length ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1) : '0.0'}
                    </div>
                    <div className="text-xs uppercase tracking-widest text-gray-300">Average</div>
                  </div>
                  <div className="bg-white/8 border border-white/10 rounded-2xl p-4">
                    <div className="text-2xl font-serif text-brand-gold">5</div>
                    <div className="text-xs uppercase tracking-widest text-gray-300">Stars Max</div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2 text-sm text-gray-300">
                  <MessageSquareText className="w-4 h-4 text-brand-gold" />
                  Name, email, rating, and your review. Nothing extra.
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-8">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="bg-white rounded-[28px] border border-gray-100 shadow-sm p-8 md:p-10"
                >
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                    <div>
                      <h2 className="text-3xl font-serif text-brand-navy">Leave your review</h2>
                      <p className="text-gray-500 mt-2">Keep it simple and honest. Your review appears below after submission.</p>
                    </div>
                    <div className="inline-flex items-center gap-2 bg-brand-light px-4 py-2 rounded-full text-sm font-medium text-brand-navy">
                      <Mail className="w-4 h-4 text-brand-gold" />
                      Email is stored with the review
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-brand-light rounded-2xl p-5">
                      <p className="text-sm font-medium text-brand-navy mb-3">Star Rating</p>
                      <div className="flex flex-wrap items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            className="focus:outline-none transition-transform hover:scale-110"
                            aria-label={`Select ${star} star rating`}
                          >
                            <Star
                              className={`w-9 h-9 transition-colors ${
                                star <= visibleRating ? 'fill-brand-gold text-brand-gold' : 'text-gray-300'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="sm:ml-3 text-sm text-gray-500">
                          {visibleRating ? `${visibleRating} out of 5` : 'Choose a rating'}
                        </span>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                          <UserRound className="w-4 h-4 text-brand-gold" />
                          Name
                        </span>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-gray-50 focus:bg-white transition-colors"
                          placeholder="Your full name"
                        />
                      </label>

                      <label className="block">
                        <span className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                          <Mail className="w-4 h-4 text-brand-gold" />
                          Email
                        </span>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-gray-50 focus:bg-white transition-colors"
                          placeholder="your@email.com"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <MessageSquareText className="w-4 h-4 text-brand-gold" />
                        Review
                      </span>
                      <textarea
                        required
                        rows={5}
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-gold bg-gray-50 focus:bg-white transition-colors resize-none"
                        placeholder="Share what your trip was like, how the service felt, and anything future travelers should know."
                      />
                    </label>

                    <button
                      type="submit"
                      className="w-full md:w-auto bg-brand-navy text-white font-semibold px-8 py-4 rounded-xl hover:bg-brand-dark transition-all shadow-md hover:shadow-lg active:scale-[0.98] inline-flex items-center justify-center gap-2"
                    >
                      Submit Review
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white rounded-[28px] border border-gray-100 shadow-sm p-8 md:p-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15, type: 'spring', stiffness: 180 }}
                    className="w-20 h-20 mx-auto rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center mb-6"
                  >
                    <CheckCircle2 className="w-11 h-11" />
                  </motion.div>
                  <h2 className="text-3xl font-serif text-brand-navy mb-3">Review submitted</h2>
                  <p className="text-gray-600 max-w-md mx-auto mb-8">
                    Thank you for sharing your experience. Your review is now saved and shown below with the latest reviews.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="bg-brand-navy text-white px-6 py-3 rounded-full font-medium hover:bg-brand-dark transition-colors"
                    >
                      Write Another Review
                    </button>
                    <Link
                      to="/"
                      className="bg-brand-light text-brand-navy px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-2"
                    >
                      Back to Home <Navigation className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="bg-white rounded-[28px] border border-gray-100 shadow-sm p-8 md:p-10"
            >
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div>
                  <span className="text-brand-gold font-medium tracking-widest text-sm uppercase mb-2 block">Traveler Reviews</span>
                  <h2 className="text-3xl font-serif text-brand-navy">Recent feedback</h2>
                </div>
                <p className="text-gray-500 text-sm">{reviews.length} review{reviews.length === 1 ? '' : 's'} saved</p>
              </div>

              {reviews.length === 0 ? (
                <div className="rounded-2xl bg-brand-light border border-dashed border-gray-200 p-10 text-center">
                  <p className="text-brand-navy font-medium">No reviews yet</p>
                  <p className="text-gray-500 mt-2 text-sm">The first submitted review will appear here in a clean card layout.</p>
                </div>
              ) : (
                <div className="grid gap-5">
                  {reviews.map((review, index) => (
                    <motion.article
                      key={review.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.18) }}
                      className="rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-brand-light/70 p-6 shadow-sm"
                    >
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-brand-navy">{review.name}</h3>
                          <p className="text-sm text-gray-500">{review.email}</p>
                        </div>
                        <div className="flex flex-col md:items-end gap-2">
                          <div className="flex items-center gap-1 text-brand-gold">
                            {[...Array(review.rating)].map((_, starIndex) => (
                              <Star key={starIndex} className="w-4 h-4 fill-current" />
                            ))}
                          </div>
                          <p className="text-xs uppercase tracking-widest text-gray-400">{formatReviewDate(review.createdAt)}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{review.content}</p>
                    </motion.article>
                  ))}
                </div>
              )}
            </motion.section>
          </div>
        </div>
      </div>
    </div>
  );
}
