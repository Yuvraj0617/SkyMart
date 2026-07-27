import { ArrowLeft } from "lucide-react";

export default function ErrorState({ onBack }) {
  return (
    <main className="px-4 py-16 text-white sm:px-6 lg:px-[5vw]">
      <button
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-sm font-semibold text-[#8f8f8f] transition hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to products
      </button>
      <p className="rounded-2xl border border-red-500/50 bg-red-500/10 p-6 text-red-200">
        Product not found.
      </p>
    </main>
  );
}
