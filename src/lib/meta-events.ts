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

export type MetaEventPayload = {
	eventId?: string;
	fbclid?: string;
	sourceUrl?: string;
	utm?: {
		source?: string;
		medium?: string;
		campaign?: string;
		content?: string;
		term?: string;
	};
	customData?: {
		value?: number;
		currency?: string;
		contentIds?: string[];
		orderId?: string;
	};
	userData?: {
		email?: string;
		phone?: string;
		name?: string;
	};
};

function readPageContext(): Pick<
	MetaEventPayload,
	"sourceUrl" | "fbclid" | "utm"
> {
	if (typeof window === "undefined") return {};
	const params = new URLSearchParams(window.location.search);
	const fbclid = params.get("fbclid") || undefined;
	const utm = {
		source: params.get("utm_source") || undefined,
		medium: params.get("utm_medium") || undefined,
		campaign: params.get("utm_campaign") || undefined,
		content: params.get("utm_content") || undefined,
		term: params.get("utm_term") || undefined,
	};
	const hasUtm = Object.values(utm).some(Boolean);
	return {
		sourceUrl: window.location.href,
		...(fbclid ? { fbclid } : {}),
		...(hasUtm ? { utm } : {}),
	};
}

/** Fires a Meta conversion event to the app's `/api/meta/events/:event` endpoint without throwing. */
export async function trackMetaEvent({
	event,
	...payload
}: { event: MetaEventKeys } & MetaEventPayload) {
	try {
		const url = `${appOrigin(process.env.NEXT_PUBLIC_APP_DOMAIN)}/api/meta/events/${event}`;
		const body: MetaEventPayload = {
			eventId: payload.eventId ?? crypto.randomUUID(),
			...readPageContext(),
			...payload,
		};
		await fetch(url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
			credentials: "include",
			keepalive: true,
		});
	} catch (e) {
		console.error("Meta API", e);
	}
}
