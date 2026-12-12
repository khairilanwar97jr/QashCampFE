import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function fetchQuantity(packageId, startDate, endDate, signal) {
  const query = new URLSearchParams({ startDate, endDate });
  const response = await fetch(`${API_URL}/api/packages/${packageId}/tent-availability?${query}`, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Tent availability could not be loaded.");
  const { availableQuantity } = await response.json();
  if (!Number.isSafeInteger(availableQuantity) || availableQuantity < 0) {
    throw new Error("Invalid tent availability.");
  }
  return availableQuantity;
}

async function fetchStandaloneQuantity(addOnId, startDate, endDate, signal) {
  const query = new URLSearchParams({ startDate, endDate });
  const response = await fetch(`${API_URL}/api/addon/availability?${query}`, { signal });
  if (!response.ok) throw new Error("Rental availability could not be loaded.");
  const items = await response.json();
  const item = items.find(({ id }) => Number(id) === addOnId);
  return item?.available === false ? 0 : Number(item?.availableQuantity ?? 0);
}

export default function useTentAvailability(packageId, startDate, endDate, calendarMonth, calendarOpen, standaloneAddOnId) {
  const [inventory, setInventory] = useState(null);
  const [range, setRange] = useState(null);
  const [calendar, setCalendar] = useState(null);
  const [revision, setRevision] = useState(0);
  const [inventoryRetry, setInventoryRetry] = useState(0);
  let mode = "legacy";
  if (standaloneAddOnId) mode = "standalone";
  else if (packageId) mode = inventory?.packageId === packageId ? inventory.mode : "checking";
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const rangeKey = `${packageId}/${startDate}/${endDate}/${revision}`;
  const monthKey = `${packageId}/${year}/${month}/${revision}`;

  useEffect(() => {
    if (!packageId || standaloneAddOnId) return;
    const controller = new AbortController();
    const today = formatLocalDate(new Date());
    fetchQuantity(packageId, today, today, controller.signal)
      .then((quantity) => {
        if (!controller.signal.aborted) setInventory({ packageId, mode: quantity === null ? "legacy" : "tent" });
      })
      .catch(() => {
        if (!controller.signal.aborted) setInventory({ packageId, mode: "error" });
      });
    return () => controller.abort();
  }, [packageId, standaloneAddOnId, inventoryRetry]);

  useEffect(() => {
    if ((mode !== "tent" && mode !== "standalone") || !startDate || !endDate || startDate >= endDate) return;
    const controller = new AbortController();
    setRange(null);
    const request = standaloneAddOnId
      ? fetchStandaloneQuantity(standaloneAddOnId, startDate, endDate, controller.signal)
      : fetchQuantity(packageId, startDate, endDate, controller.signal);
    request
      .then((quantity) => {
        if (controller.signal.aborted) return;
        if (quantity === null) setInventory({ packageId, mode: "legacy" });
        else if (Number.isSafeInteger(quantity) && quantity >= 0) setRange({ key: rangeKey, quantity });
        else setRange({ key: rangeKey, error: true });
      })
      .catch(() => {
        if (!controller.signal.aborted) setRange({ key: rangeKey, error: true });
      });
    return () => controller.abort();
  }, [mode, packageId, standaloneAddOnId, startDate, endDate, rangeKey]);

  useEffect(() => {
    if (mode !== "tent" || !calendarOpen) return;
    const controller = new AbortController();
    const today = formatLocalDate(new Date());
    const dates = Array.from({ length: new Date(year, month + 1, 0).getDate() }, (_, index) =>
      formatLocalDate(new Date(year, month, index + 1))
    ).filter((date) => date >= today);
    Promise.allSettled(dates.map(async (date) => [
      date, await fetchQuantity(packageId, date, date, controller.signal),
    ])).then((results) => {
      if (controller.signal.aborted) return;
      const quantities = Object.fromEntries(results.flatMap((result) => result.status === "fulfilled" ? [result.value] : []));
      if (Object.values(quantities).includes(null)) {
        setInventory({ packageId, mode: "legacy" });
        return;
      }
      setCalendar({ key: monthKey, quantities, error: results.some((result) => result.status === "rejected") });
    });
    return () => controller.abort();
  }, [mode, calendarOpen, packageId, year, month, monthKey]);

  return {
    mode,
    range: range?.key === rangeKey ? range : null,
    calendar: calendar?.key === monthKey ? calendar : null,
    revision,
    refresh: () => {
      if (mode === "error") setInventoryRetry((current) => current + 1);
      setRevision((current) => current + 1);
    },
  };
}
