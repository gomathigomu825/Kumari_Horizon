import React from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating, setRating, size = 18, interactive = false }) => {
  const [hover, setHover] = React.useState(0);

  const handleClick = (val) => {
    if (interactive && setRating) {
      setRating(val);
    }
  };

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleClick(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          className={`${interactive ? 'cursor-pointer' : 'cursor-default'} transition-transform active:scale-95`}
          disabled={!interactive}
        >
          <Star
            size={size}
            className={`${
              (hover || rating) >= star
                ? 'text-yellow-500 fill-yellow-500'
                : 'text-slate-300 dark:text-slate-700'
            } transition-colors`}
          />
        </button>
      ))}
    </div>
  );
};

export default StarRating;
