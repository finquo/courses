import type { CourseId } from "@/lib/course-ids";
import { coursePrice, inr } from "@/lib/pricing";

export function Brand({ href = "#top" }: { href?: string }) {
	return (
		<a className="brand" href={href} aria-label="Finquo Junior home">
			<svg aria-hidden="true">
				<use href="#logo-with-text" />
			</svg>
			<span className="sr">Finquo Junior</span>
		</a>
	);
}

export function PriceBox({ id }: { id: CourseId }) {
	const { payable, original, percentOff } = coursePrice(id);
	return (
		<div className="pricebox">
			<div className="row">
				<span className="price">{inr(payable)}</span>
				<span className="gst">incl. GST</span>
			</div>
			{percentOff > 0 && (
				<div className="row">
					<span className="was">
						<s>{inr(original)} + GST</s>
					</span>
					<span className="save">{percentOff}% off</span>
				</div>
			)}
		</div>
	);
}
