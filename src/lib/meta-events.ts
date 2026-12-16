import { appOrigin } from "./app-url";

export type MetaEventKeys =
	| "InitiateCheckout"
	| "AddToCart"
	| "AddPaymentInfo"
	| "ViewContent"
	| "Lead"
	| "Purchase"
	| "CompleteRegistration"
	| "Search"
	| "AddToWishlist"
	| "StartTrial"
	| "Subscribe"
	| "Contact"
	| "SubmitApplication"
	| "Schedule"
	| "CustomizeProduct"
	| "Donate"
	| "FindLocation";

/** Fires a Meta conversion event to the app's `/api/meta/events/:event` endpoint without throwing. */
export async function trackMetaEvent({ event }: { event: MetaEventKeys }) {
	try {
		const url = `${appOrigin(process.env.NEXT_PUBLIC_APP_DOMAIN)}/api/meta/events/${event}`;
		await fetch(url, {
			method: "POST",
			credentials: "include",
			keepalive: true,
		});
	} catch (e) {
		console.error("Meta API", e);
	}
}
