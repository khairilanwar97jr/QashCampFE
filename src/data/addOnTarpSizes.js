export function getTarpDisplayName(name = "") {
  const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (normalizedName === "largetarp") return "Tarp XL";
  if (/^tarpl(?:3x3(?:m)?|$)/.test(normalizedName)) return "Tarp S";
  return name;
}

export function getAddOnTarpSize(name = "") {
  const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (/tarp(?:xl)?naturehike|naturehike(?:xl)?tarp/.test(normalizedName)) return "600 × 300 cm";
  if (/tarpl(?:3x3(?:m)?|$)/.test(normalizedName)) return "300 × 300 cm";
}
