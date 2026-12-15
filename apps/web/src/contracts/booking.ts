/**
 * Historical future scope only. DEC-V1-STATIC-01 excludes this entire port from
 * v1. No runtime consumer; reactivation requires a separate owner decision.
 * Future H07/A07 integration boundary, NOT an adapter or an operational API.
 * No fetch, database driver, environment secret, engine import or live endpoint.
 * Document 10 v1.0 supersedes the historical engine payloads. R08 must reconcile
 * IDs, policy/quote versions, capability-scoped idempotency and price conflicts.
 */
import type { FeaturedVilla } from "@/content/villas";

export type BookingSurface = "H07" | "A07";
export type LocalDate = string & { readonly __localDate: unique symbol };
export type ApprovedEngineVillaId = string & {
  readonly __approvedEngineVillaId: unique symbol;
};
export type BookingErrorCode =
  | "INVALID_INPUT"
  | "UNAVAILABLE"
  | "PRICE_CHANGED"
  | "QUOTE_EXPIRED"
  | "POLICY_VIOLATION"
  | "IDEMPOTENCY_MISMATCH"
  | "AUTH_REQUIRED"
  | "RATE_LIMITED"
  | "TEMPORARY_UNAVAILABLE";
export type DateSelection = Readonly<{
  checkIn: LocalDate;
  checkOut: LocalDate;
  guests: number;
}>;
export type PublicAvailability = Readonly<{
  villaId: ApprovedEngineVillaId;
  asOf: string;
  timezone: string;
  days: readonly Readonly<{
    date: LocalDate;
    selectableArrival: boolean;
    selectableDeparture: boolean;
  }>[];
}>;
export type ServerQuote = Readonly<{
  quoteId: string;
  policyVersion: string;
  expiresAt: string;
  currency: string;
  minorUnit: number;
  totalMinor: number;
  breakdown: readonly Readonly<{ label: string; amountMinor: number }>[];
}>;
export interface FutureBookingPort {
  readonly villa: FeaturedVilla;
  readonly sharedSurfaces: readonly ["H07", "A07"];
  availability(
    selection: Pick<DateSelection, "checkIn" | "checkOut">,
    signal: AbortSignal,
  ): Promise<PublicAvailability>;
  quote(selection: DateSelection, signal: AbortSignal): Promise<ServerQuote>;
  // Creation/contact/status capability contracts stay blocked until BK + security
  // review. Never infer an authorization scope from an idempotency key alone.
}
export const bookingIntegrationState = "out-of-v1-scope" as const;
