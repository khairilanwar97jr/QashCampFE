import smallDomeImage from "../assets/smalldome-39-optimized.jpg";
import autoDomeImage from "../assets/autodome-42-optimized.jpg";
import largeTarpImage from "../assets/largetarp-45-optimized.jpg";

const categories = [
  { value: "All", label: "All" },
  { value: "Dome", label: "Dome & Shelter" },
];
const domePreviews = [
  { id: "preview-small-dome", addOnId: 18, name: "Small Dome", size: "300 × 300 × 210 cm", price: 20, standalonePrice: 50, imageUrl: smallDomeImage, preview: true },
  { id: "preview-auto-dome", addOnId: 19, name: "Auto Dome", size: "310 × 310 × 210 cm", price: 50, standalonePrice: 90, imageUrl: autoDomeImage, preview: true },
  { id: "preview-large-tarp", addOnId: 20, name: "Large Tarp", size: "500 × 400 cm", price: 20, standalonePrice: 40, imageUrl: largeTarpImage, preview: true },
];

const allItemOrder = [
  /lamp|lantern|light|bulb|shoietrip|shinetrip/,
  /bbq|barbe[qc]ue/,
  /firepit/,
  /stove|dapur/,
  /chair|kerusi/,
  /fan|kipas/,
  /matt?ress|airbed|tilam/,
];

function itemPriority({ name }) {
  const normalized = (name ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const rank = allItemOrder.findIndex((pattern) => pattern.test(normalized));
  return rank === -1 ? allItemOrder.length : rank;
}

export function getVisibleAddOns(addOns, category, excludedAddOnId) {
  const visible = addOns.filter((addOn) => matchesAddOnCategory(addOn, category));
  if (category === "All") return visible.sort((a, b) => itemPriority(a) - itemPriority(b));
  if (category !== "Dome") return visible;

  const normalizeName = (name) => (name ?? "").toLowerCase().replace(/\s/g, "");
  const matchesPreview = (addOn, preview) =>
    Number(addOn.id) === preview.addOnId || normalizeName(addOn.name) === normalizeName(preview.name);
  return [
    ...visible.map((addOn) => {
      const preview = domePreviews.find((item) => matchesPreview(addOn, item));
      return preview ? { ...addOn, size: preview.size, standalonePrice: preview.standalonePrice } : addOn;
    }),
    ...domePreviews.filter((preview) =>
      preview.addOnId !== Number(excludedAddOnId) &&
      !visible.some((addOn) => matchesPreview(addOn, preview))
    ),
  ];
}

export function matchesAddOnCategory(addon, category) {
  const name = addon.name ?? "";
  const isTarp = /tarp/i.test(name);
  if (category === "All") return !isTarp && !/\b(?:auto|small)\s*dome\b/i.test(name);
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
