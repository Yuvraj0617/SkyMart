import { Star } from "lucide-react";

export default function ProductRating({ rating, reviews }) {
  const roundedRating = Math.round(rating);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={17}
            className={
              index < roundedRating
                ? "fill-[#ffc400] text-[#ffc400]"
                : "fill-[#353535] text-[#353535]"
            }
          />
        ))}
      </div>
      <span className="text-sm font-bold text-[#8f8f8f]">{rating}</span>
      <span className="text-sm font-semibold text-[#686868]">
        ({reviews} reviews)
      </span>
    </div>
  );
}
