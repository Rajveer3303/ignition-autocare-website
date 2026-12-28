import { BOOKING_HOST } from "@/lib/tracking";

export function bookingUrl(service?: string): string {
  const base = `https://${BOOKING_HOST}/garage`;
  return service ? `${base}?service=${service}` : base;
}
