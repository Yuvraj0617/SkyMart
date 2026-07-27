import { ChevronLeft, ChevronRight, Heart, RotateCcw, Shield, ShoppingCart, Truck } from "lucide-react";
import ProductRating from "./ProductRating";
import ProductFeatureCard from "./ProductFeatureCard";

export default function ProductInfoSection({
  product,
  category,
  reviews,
  isInCart,
  onAddToCart,
  onPrev,
  onNext,
  productIndex,
  totalProducts,
}) {
  const features = [
    { icon: Truck, title: "Free Delivery", subtitle: "On orders $50+" },
    { icon: Shield, title: "Secure Pay", subtitle: "256-bit SSL" },
    { icon: RotateCcw, title: "Easy Returns", subtitle: "30-day policy" },
  ];

  return (
    <div>
      {/* Category Badge */}
      <span className="inline-flex rounded-full bg-[#c8f400]/20 px-3 py-1 text-xs font-bold text-[#c8f400] ring-1 ring-[#c8f400]/40">
        {category}
      </span>

      {/* Title */}
      <h1 className="mt-5 text-2xl font-extrabold leading-tight sm:text-4xl">
        {product.title}
      </h1>

      {/* Rating */}
      <div className="mt-5">
        <ProductRating rating={product.rating} reviews={reviews} />
      </div>

      <div className="my-6 h-px bg-[#d8d8d8]" />

      {/* Price */}
      <p className="text-3xl font-extrabold text-[#c8f400] sm:text-4xl">${product.price}</p>

      <div className="my-6 h-px bg-[#d8d8d8]" />

      {/* Description */}
      <p className="max-w-xl text-base leading-7 text-[#8f8f8f]">
        {product.description}
      </p>

      {/* Add to Cart & Wishlist */}
      <div className="mt-6 grid grid-cols-[1fr_48px] gap-3">
        <button
          onClick={onAddToCart}
          className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#c8f400] text-base font-bold text-black transition hover:bg-lime-300"
        >
          <ShoppingCart size={18} />
          {isInCart ? "Add More" : "Add to Cart"}
        </button>
        <button className="flex h-12 items-center justify-center rounded-2xl border border-[#303030] bg-[#111111] text-[#778091] transition hover:border-[#c8f400] hover:text-[#c8f400]">
          <Heart size={20} />
        </button>
      </div>

      {/* Feature Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, subtitle }) => (
          <ProductFeatureCard
            key={title}
            icon={Icon}
            title={title}
            subtitle={subtitle}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
        <button
          onClick={onPrev}
          disabled={productIndex <= 0}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#242424] text-sm font-bold text-white transition hover:bg-[#303030] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft size={16} />
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={productIndex >= totalProducts - 1}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#c8f400] text-sm font-bold text-black transition hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
