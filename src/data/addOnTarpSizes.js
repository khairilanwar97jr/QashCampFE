export function getAddOnTarpSize(name = "") {
  const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (/tarp(?:xl)?naturehike|naturehike(?:xl)?tarp/.test(normalizedName)) return "6 × 3 m";
  if (/tarpl(?:3x3(?:m)?|$)/.test(normalizedName)) return "3 × 3 m";
}
