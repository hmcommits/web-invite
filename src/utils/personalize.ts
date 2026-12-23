export interface GuestPersonalization {
  guestName: string;
  side: "bride" | "groom" | "both";
  defaultGuests: number;
}

export function getGuestPersonalization(): GuestPersonalization {
  if (typeof window === "undefined") {
    return { guestName: "", side: "both", defaultGuests: 2 };
  }
  const params = new URLSearchParams(window.location.search);
  const rawName = (params.get("guest") || params.get("to") || "").trim();
  const safeName = rawName.replace(/[<>]/g, "").slice(0, 64);
  const sideParam = (params.get("side") || "").toLowerCase();
  const side: "bride" | "groom" | "both" =
    sideParam === "bride" || sideParam === "groom" ? sideParam : "both";
  const countRaw = Number(params.get("guests") || "2");
  const defaultGuests = Number.isFinite(countRaw) && countRaw >= 1 && countRaw <= 12 ? Math.round(countRaw) : 2;
  return { guestName: safeName, side, defaultGuests };
}
