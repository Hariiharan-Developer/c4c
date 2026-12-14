export type ReviewSource = "local" | "google";

export interface ReviewOwnerReply {
  text: string;
  time: string;
}

export interface Review {
  id: string;
  name: string;
  reviewerMeta?: string;
  vehicle?: string;
  area?: string;
  rating: number;
  text: string;
  date: string;
  relativeTime?: string;
  avatar: string;
  source: ReviewSource;
  ownerReply?: ReviewOwnerReply;
}

export interface ReviewsSummary {
  averageRating: number;
  totalReviews: number;
  reviews: Review[];
}
