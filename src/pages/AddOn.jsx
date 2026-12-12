import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import AddOnImage from "../components/AddOnImage";
import AddOnNotes from "../components/AddOnNotes";
import { getTarpDisplayName } from "../data/addOnTarpSizes";
import AddOnCategoryFilter, { getVisibleAddOns } from "../components/AddOnCategoryFilter";

export default function AddOn() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [addons, setAddons] = useState([]); // ✅ define state here
  const [error, setError] = useState(null);
  const [category, setCategory] = useState("All");
  const visibleAddOns = getVisibleAddOns(addons, category);

  useEffect(() => {
    fetch(`${API_URL}/api/addon`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch addons");
        return res.json();
      })
      .then((data) => setAddons(data)) // ✅ set the response here
      .catch((err) => {
        console.error("Error fetching addons:", err);
        setError(err.message);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-green-50 p-10">
        <h1 className="text-3xl font-bold text-center mb-8">🌿 Choose Your Add-ons</h1>

        {error && (
          <p className="text-red-500 text-center mb-4">
            ❌ {error}
          </p>
        )}

        {addons.length > 0 && (
          <AddOnCategoryFilter category={category} onChange={setCategory} />
        )}

        {addons.length === 0 ? (
          <p className="text-center text-gray-600">No add-ons available.</p>
        ) : visibleAddOns.length === 0 ? (
          <p className="text-center text-gray-600">No add-ons in this category.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {visibleAddOns.map((addon) => (
              <div
                key={addon.id}
                className={`shadow-md rounded-xl p-6 flex flex-col items-center border ${
                  addon.avail || addon.preview ? "bg-white border-gray-200" : "bg-[#E0DFD7] border-[#C5C2B3]"
                }`}
              >
                <AddOnImage
                  addon={addon}
                  className="w-32 h-32 object-cover rounded-lg mb-4"
                />
                <h2 className="text-xl font-semibold">{getTarpDisplayName(addon.name)}</h2>
                <AddOnNotes name={addon.name} size={addon.size} />
                <p className={`mt-2 text-gray-600 ${addon.standalonePrice != null ? "text-xs" : ""}`}>
                  RM {addon.price}{addon.standalonePrice != null && " with tent"}
                </p>
                {addon.standalonePrice != null && (
                  <p className="text-[11px] text-gray-600">RM {addon.standalonePrice} without tent</p>
                )}
                <p
                  className={`mt-1 text-sm ${
                    addon.avail ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {addon.preview ? "Preview" : addon.avail ? "Available" : "Unavailable"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
