import React, { useState, useEffect, useCallback } from 'react';
import { MessageSquare, Star, Filter, ArrowUpDown } from 'lucide-react';
import ReviewCard from './ReviewCard';
import ReviewForm from './ReviewForm';
import StarRating from '../common/StarRating';
import reviewService from '../../services/reviewService';

const ReviewSection = ({ placeId, accommodationId }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest'); // newest, oldest, highest
  const id = placeId || accommodationId;

  const fetchReviews = useCallback(async () => {
    try {
      const { data } = await reviewService.getReviews(id);
      setReviews(data);
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
    if (sortBy === 'highest') return b.rating - a.rating;
    return 0;
  });

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: reviews.length > 0 
      ? (reviews.filter(r => r.rating === star).length / reviews.length) * 100 
      : 0
  }));

  if (loading) return <div className="h-40 flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>;

  return (
    <div className="space-y-10 pt-10 border-t border-slate-100 dark:border-slate-800">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Rating Summary */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-xl font-black text-slate-800 dark:text-white flex items-center gap-2 uppercase tracking-widest leading-none">
            <Star className="text-yellow-500 fill-yellow-500" size={24} /> Reviews
          </h3>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl text-center space-y-4">
            <div className="text-6xl font-black text-slate-800 dark:text-white">{averageRating}</div>
            <div className="flex justify-center"><StarRating rating={Math.round(averageRating)} size={24} /></div>
            <div className="text-sm font-bold text-slate-400 capitalize underline decoration-primary underline-offset-4">
              Based on {reviews.length} Experiences
            </div>
          </div>

          <div className="space-y-3">
            {ratingCounts.map(({ star, count, percentage }) => (
              <div key={star} className="flex items-center gap-4 group">
                <span className="text-[10px] font-black text-slate-400 w-4 tracking-widest">{star}★</span>
                <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-1000 group-hover:brightness-110" 
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-[10px] font-black text-slate-500 w-8">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review List & Form */}
        <div className="lg:col-span-2 space-y-8">
          <ReviewForm 
            placeId={placeId} 
            accommodationId={accommodationId} 
            onReviewAdded={fetchReviews} 
          />

          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
            <h4 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-2 leading-none">
              <MessageSquare size={16} className="text-secondary" /> User Stories
            </h4>
            
            <div className="flex items-center gap-2">
              <ArrowUpDown size={14} className="text-slate-400" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-black text-slate-600 dark:text-slate-300 outline-none uppercase tracking-widest cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="highest">Highest Rated</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          <div className="space-y-6">
            {sortedReviews.length > 0 ? (
              sortedReviews.map(review => (
                <ReviewCard key={review._id} review={review} onUpdate={fetchReviews} />
              ))
            ) : (
              <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-300">
                  <MessageSquare size={32} />
                </div>
                <div>
                  <p className="text-sm font-black text-slate-400 uppercase tracking-widest">No reviews yet</p>
                  <p className="text-xs font-medium text-slate-400 mt-1">Be the first to share your experience!</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;
