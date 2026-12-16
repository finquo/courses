// Prices come from src/data.json, written by scripts/fetch-pricing.ts.
import data from "@/data.json";
import { appOrigin } from "./app-url";
import { COURSE_IDS, type CourseId } from "./course-ids";
import type { Pricing } from "./pricing-schema";

const pricing = data as Pricing;

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** The discount of the highest tier that `count` courses reach. */
function discountFor(count: number) {
	let best = { count: 0, percentage: 0 };
	for (const tier of pricing.discounts) {
		if (tier.count <= count && tier.count > best.count) best = tier;
	}
	return best.percentage;
}

/** IN totals for a selection of courses. */
export function quote(ids: readonly CourseId[]) {
	let amount = 0;
	let original = 0;
	for (const id of ids) {
		amount += pricing.courses[id]?.amount.IN;
		original += pricing.courses[id]?.originalAmount.IN;
	}
	return {
		payable: amount * (1 - discountFor(ids.length) / 100),
		original,
	};
}

/** What one course costs when bought alone. */
export function coursePrice(id: CourseId) {
	const { payable, original } = quote([id]);
	return {
		payable,
		original,
		percentOff: Math.max(0, Math.round((1 - payable / original) * 100)),
	};
}

/** Formats seconds into hours and minutes (e.g. "2h 15m" or "2 min"), or null when 0. */
export function formatDuration(seconds: number): string | null {
	if (seconds <= 0) return null;
	const hours = Math.floor(seconds / 3600);
	const minutes = Math.floor((seconds % 3600) / 60);
	if (hours > 0 && minutes > 0) return `${hours}h ${minutes}m`;
	if (hours > 0) return `${hours}h`;
	if (minutes > 0) return `${minutes} min`;
	return "< 1 min";
}

/** Module, video, duration and quiz stats from the app's course data. */
export function courseStats(id: CourseId) {
	const c = pricing.courses[id];
	return {
		moduleCount: c.moduleCount,
		videoCount: c.videoCount,
		totalDuration: c.totalDuration,
		durationLabel: formatDuration(c.totalDuration),
		quizCount: c.quizCount,
	};
}

const range = (values: number[]) => {
	const min = Math.min(...values);
	return values.every((v) => v === min) ? inr(min) : `from ${inr(min)}`;
};

/** For copy that isn't about one course: "₹1,950", or "from ₹1,950" if they differ. */
export const PRICE_LABEL = range(
	COURSE_IDS.map((id) => coursePrice(id).payable),
);
export const ORIGINAL_PRICE_LABEL = range(
	COURSE_IDS.map((id) => coursePrice(id).original),
);
export const SAME_PRICE = !PRICE_LABEL.startsWith("from");

/** Such as "10% off 2 or more courses", or null when buying more earns nothing. */
export const BUNDLE_OFFER = (() => {
	const tiers = COURSE_IDS.map((_, i) => ({
		count: i + 1,
		percentage: discountFor(i + 1),
	})).filter((t) => t.count > 1 && t.percentage > discountFor(1));
	if (!tiers.length) return null;
	if (tiers.every((t) => t.percentage === tiers[0].percentage))
		return `${tiers[0].percentage}% off ${tiers[0].count} or more courses`;
	return tiers
		.map((t) => `${t.percentage}% off ${t.count} courses`)
		.join(" and ");
})();

const PRESERVED_PARAMS = [
	"utm_source",
	"utm_medium",
	"utm_campaign",
	"utm_content",
	"utm_term",
	"fbclid",
] as const;

/** Checkout on the app: /purchase/courses?ids=l1,l2&country=IN */
export function paymentLink(
	ids: readonly CourseId[],
	country = "IN",
	search?: string,
) {
	const url = new URL(
		"/purchase/courses",
		appOrigin(process.env.NEXT_PUBLIC_APP_DOMAIN),
	);
	url.searchParams.set("ids", ids.join(","));
	url.searchParams.set("country", country);
	if (search) {
		const incoming = new URLSearchParams(search);
		for (const key of PRESERVED_PARAMS) {
			const val = incoming.get(key);
			if (val) url.searchParams.set(key, val);
		}
	}
	return url.href;
}
