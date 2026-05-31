import { Review } from "@/data/reviews-data";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-surface rounded-2xl p-6 shadow-md border border-border-light hover:shadow-lg transition-all duration-300 min-w-[300px] sm:min-w-[340px] flex-shrink-0">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-full gradient-primary flex items-center justify-center">
          <span className="font-heading font-bold text-white text-sm">
            {review.avatar}
          </span>
        </div>
        <div>
          <p className="font-heading font-semibold text-text-heading text-sm">
            {review.name}
          </p>
          <p className="text-text-light text-xs">{review.date}</p>
        </div>
      </div>

      {/* Stars */}
      <div className="flex items-center gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < review.rating ? "text-star" : "text-border-light"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Text */}
      <p className="text-text-body text-sm leading-relaxed">
        &ldquo;{review.text}&rdquo;
      </p>
    </div>
  );
}
