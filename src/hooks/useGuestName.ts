import { useEffect, useState } from "react";

export const GUEST_FALLBACK = "Dear Guest";

/**
 * Guest-wise personalisation.
 * Reads `?guest=` from the URL (backend will later resolve a guest token).
 * Falls back to "Dear Guest" when unavailable.
 */
export function useGuestName(): string {
  const [name, setName] = useState(GUEST_FALLBACK);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("guest") ?? params.get("g") ?? "").trim();
    if (raw) setName(raw.slice(0, 48));
  }, []);

  return name;
}

/** Replace {Guest-Name} tokens inside any backend-provided string. */
export function personalize(text: string, guestName: string): string {
  return text.replace(/\{Guest-?Name\}/gi, guestName);
}
