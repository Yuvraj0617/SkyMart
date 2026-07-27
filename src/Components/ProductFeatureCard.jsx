export default function ProductFeatureCard({ icon: Icon, title, subtitle }) {
  return (
    <div className="rounded-2xl border border-[#d8d8d8] p-4 text-center">
      <Icon size={18} className="mx-auto text-[#c8f400]" />
      <p className="mt-2 text-xs font-bold">{title}</p>
      <p className="mt-1 text-[11px] text-[#737373]">{subtitle}</p>
    </div>
  );
}
