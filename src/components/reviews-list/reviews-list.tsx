import { memo } from 'react';
import Review from '../review/review';
import { Comment } from '../../types/comment';

type ReviewsListProps = {
  reviews: Comment[];
};

function ReviewsList({ reviews }: ReviewsListProps): JSX.Element {
  return (
    <>
      <h2 className="reviews__title">Reviews &middot; <span className="reviews__amount">{reviews.length}</span></h2>
      <ul className="reviews__list">
        {reviews.map((review) => (
          <Review key={review.id} review={review} />
        ))}
      </ul>
    </>
  );
}

const MemoizedReviewsList = memo(ReviewsList);
export default MemoizedReviewsList;
