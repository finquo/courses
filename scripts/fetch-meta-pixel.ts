// Build-time step: downloads the Meta Pixel ID from the app into src/meta-pixel.ts.
// Invalid or empty pixel IDs stop the build.
import "varlock/auto-load";
import { writeFileSync } from "node:fs";
import { z } from "zod";
import { appOrigin } from "@/lib/app-url";

const file = "src/meta-pixel.ts";
const url = `${appOrigin(process.env.NEXT_PUBLIC_APP_DOMAIN)}/api/meta/events/get`;
const schema = z.object({ pixelId: z.string().min(1) });

function fail(reason: string): never {
	console.error(`Could not get Meta Pixel ID from ${url}\n${reason}`);
	process.exit(1);
}

const res = await fetch(url, {
	headers: { Accept: "application/json" },
	signal: AbortSignal.timeout(15_000),
}).catch((error) => fail(String(error)));

if (!res.ok) fail(`HTTP ${res.status}`);

const data: unknown = await res
	.json()
	.catch(() => fail("The response is not JSON."));

const result = schema.safeParse(data);
if (!result.success) fail(z.prettifyError(result.error));

writeFileSync(
	file,
	`export const META_PIXEL_ID = ${JSON.stringify(result.data.pixelId)};\n`,
);
console.log(`Fetched Meta Pixel ID from ${url}`);
