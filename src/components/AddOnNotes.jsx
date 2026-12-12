import { getAddOnTarpSize } from "../data/addOnTarpSizes";

export default function AddOnNotes({ name = "", size }) {
  const normalizedName = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const notes = [];
  const displaySize = size ?? getAddOnTarpSize(name);
  if (displaySize) notes.push(displaySize);
  const isMattress = /mattress|matress|tilam|airbed/.test(normalizedName);

  if (isMattress) {
    notes.push("Not for Awan / Senja / Purnama");
  }
  if (/chair|kerusi/.test(normalizedName)) {
    notes.push("For users under 90 kg.");
  }
  if (/fan|kipas/.test(normalizedName) ||
      (/blackdog/.test(normalizedName) && /lamp|light|lantern/.test(normalizedName))) {
    notes.push("Rechargeable · ~4 hours");
  }

  if (!notes.length) return null;

  return (
    <ul className="mt-2 space-y-1 text-xs leading-relaxed text-stone-600">
      {notes.map((note) => <li key={note}>{note}</li>)}
    </ul>
  );
}
