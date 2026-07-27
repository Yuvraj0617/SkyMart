export default function ProductImageSection({ image, title }) {
  return (
    <div className="flex min-h-108 items-center justify-center rounded-3xl bg-white p-8 sm:p-12">
      <img
        src={image}
        alt={title}
        className="max-h-77.5 w-full object-contain"
      />
    </div>
  );
}
