import smallDomeImage from "../assets/smalldome-39-optimized.jpg";
import autoDomeImage from "../assets/autodome-42-optimized.jpg";
import largeTarpImage from "../assets/largetarp-45-optimized.jpg";

const categories = [
  { value: "All", label: "All" },
  { value: "Dome", label: "Dome & Shelter" },
];
export const domePreviews = [
  { id: "preview-small-dome", name: "Small Dome", size: "300 × 300 × 210 cm", price: 20, imageUrl: smallDomeImage, preview: true },
  { id: "preview-auto-dome", name: "Auto Dome", size: "310 × 310 × 210 cm", price: 50, imageUrl: autoDomeImage, preview: true },
  { id: "preview-large-tarp", name: "Large Tarp", size: "500 × 400 cm", price: 20, imageUrl: largeTarpImage, preview: true },
];

export function matchesAddOnCategory(addon, category) {
  const name = addon.name ?? "";
  const isTarp = /tarp/i.test(name);
  if (category === "All") return !isTarp;
  return isTarp || /dome|shelter|fly\s*sheet/i.test(name);
}

export default function AddOnCategoryFilter({ category, onChange }) {
  return (
    <div
      role="group"
      aria-label="Add-on category"
      className="mx-auto mb-4 grid w-64 max-w-full shrink-0 grid-cols-2 gap-1 rounded-full border border-[#e2cda3] bg-[#fffaf0] p-1 shadow-sm"
    >
      {categories.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          aria-pressed={category === value}
          onClick={() => onChange(value)}
          className={`min-h-11 rounded-full text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#365132] ${
            category === value
              ? "bg-[#365132] text-white shadow-sm"
              : "text-[#365132] hover:bg-[#dce8d9]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
