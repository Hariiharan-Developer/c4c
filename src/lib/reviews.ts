import { reviewsData } from "@/assets";
import type { Review, ReviewsSummary } from "@/types";

export interface ReviewsAdapter {
  fetchReviews(): Promise<Review[]>;
}

const localReviewsAdapter: ReviewsAdapter = {
  async fetchReviews(): Promise<Review[]> {
    return reviewsData;
  },
};

/**
 * Service layer for customer reviews.
 * Swap `activeAdapter` with a Google Places / Business Profile adapter later
 * without changing any UI components or schema generators.
 */
const activeAdapter: ReviewsAdapter = localReviewsAdapter;

export async function getReviews(): Promise<Review[]> {
  return activeAdapter.fetchReviews();
}

export async function getReviewsSummary(): Promise<ReviewsSummary> {
  const reviews = await getReviews();
  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? Number((reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1))
      : 4.8;

  return {
    averageRating,
    totalReviews,
    reviews,
  };
}
