// Build-time step: downloads prices from the app into src/data.json.
// An existing src/data.json is used as it is (delete it to fetch again).
// Either way, invalid prices stop the build.
import "varlock/auto-load";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { z } from "zod";
import { appOrigin } from "@/lib/app-url";
import { COURSE_IDS } from "@/lib/course-ids";
import { pricingSchema } from "@/lib/pricing-schema";

const file = "src/data.json";
const url = `${appOrigin(process.env.NEXT_PUBLIC_APP_DOMAIN)}/api/openapi/course/data`;
const useFile = existsSync(file);

function fail(reason: string): never {
	console.error(
		`Could not get prices from ${useFile ? file : url}\n${reason}`,
	);
	process.exit(1);
}

async function download() {
	const res = await fetch(url, {
		method: "POST",
		headers: {
			Accept: "*/*",
			"Content-Type": "application/json",
		},
		body: JSON.stringify({ ids: [...COURSE_IDS] }),
		signal: AbortSignal.timeout(15_000),
	}).catch((error) => fail(String(error)));
	if (!res.ok) fail(`HTTP ${res.status}`);
	return res.json().catch(() => fail("The response is not JSON."));
}

const data = await download();

const result = pricingSchema.safeParse(data);
if (!result.success) fail(z.prettifyError(result.error));

writeFileSync(file, `${JSON.stringify(result.data, null, "\t")}\n`);
console.log("Created data.json file");
