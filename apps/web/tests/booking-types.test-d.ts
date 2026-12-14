import type { FeaturedVilla, InquiryVilla } from "../src/content/villas";
import type { FutureBookingPort } from "../src/contracts/booking";
declare const featured: FeaturedVilla;
declare const inquiry: InquiryVilla;
const allowed: FutureBookingPort["villa"] = featured;
// @ts-expect-error An inquiry villa must never enter the booking port.
const forbidden: FutureBookingPort["villa"] = inquiry;
void allowed; void forbidden;
