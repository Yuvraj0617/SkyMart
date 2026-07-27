export default function ProductImageSection({ image, title }) {
  return (
    <div className="flex min-h-[280px] items-center justify-center rounded-2xl bg-white p-6 sm:min-h-[360px] sm:p-12 lg:min-h-[432px]">
      <img
        src={image}
        alt={title}
        className="max-h-[240px] w-full object-contain sm:max-h-[310px]"
      />
    </div>
  );
}
