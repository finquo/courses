import { z } from "zod";
import { COURSE_IDS } from "./course-ids";

/** Amounts in major units, keyed by ISO 3166-1 alpha-2 country code. IN is required. */
const money = z
	.object({ IN: z.number().positive() })
	.catchall(z.number().positive());

/** Response of POST /api/openapi/course/data */
export const pricingSchema = z.object({
	courses: z.record(
		z.enum(COURSE_IDS),
		z.object({
			amount: money,
			originalAmount: money,
			moduleCount: z.number().int().nonnegative(),
			videoCount: z.number().int().nonnegative(),
			totalDuration: z.number().nonnegative(),
			quizCount: z.number().int().nonnegative(),
		}),
	),
	allowCoupons: z.boolean(),
	discounts: z.array(
		z.object({
			count: z.number().int().positive(),
			percentage: z.number().min(0).max(100),
		}),
	),
});

export type Pricing = z.infer<typeof pricingSchema>;
