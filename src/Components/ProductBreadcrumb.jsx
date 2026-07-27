import { ArrowLeft } from "lucide-react";

export default function ProductBreadcrumb({ category, title, onBack }) {
  return (
    <button
      onClick={onBack}
      className="mb-8 flex items-center gap-2 text-sm font-semibold text-[#777777] transition hover:text-white"
    >
      <ArrowLeft size={16} />
      Products / {category} /{" "}
      <span className="text-[#d7d7d7]">{title}</span>
    </button>
  );
}
