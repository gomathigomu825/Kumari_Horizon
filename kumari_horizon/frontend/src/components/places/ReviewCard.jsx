import React from 'react';
import { ThumbsUp, Trash2 } from 'lucide-react';
import StarRating from '../common/StarRating';
import { useAuth } from '../../context/AuthContext';
import reviewService from '../../services/reviewService';
import { toast } from 'react-hot-toast';

const ReviewCard = ({ review, onUpdate }) => {
  const { user } = useAuth();
  const isOwner = user && review.user._id === user._id;

  const handleHelpful = async () => {
    try {
      await reviewService.markHelpful(review._id);
      onUpdate();
    } catch (err) {
      toast.error('Failed to mark as helpful');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this review?')) {
      try {
        await reviewService.deleteReview(review._id);
        toast.success('Review deleted');
        onUpdate();
      } catch (err) {
        toast.error('Failed to delete review');
      }
    }
  };

  return (
    <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl space-y-4">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black">
            {review.user?.avatar ? (
              <img src={review.user.avatar} alt={review.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              review.name.charAt(0)
            )}
          </div>
          <div>
            <h5 className="text-sm font-black text-slate-800 dark:text-white leading-none">{review.name}</h5>
            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">
              {new Date(review.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
        <StarRating rating={review.rating} size={14} />
      </div>

      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium italic">
        "{review.comment}"
      </p>

      <div className="flex justify-between items-center pt-2">
        <button 
          onClick={handleHelpful}
          className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors"
        >
          <ThumbsUp size={14} />
          <span>Helpful ({review.helpful || 0})</span>
        </button>

        {isOwner && (
          <button 
            onClick={handleDelete}
            className="p-2 text-slate-300 hover:text-red-500 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default ReviewCard;
