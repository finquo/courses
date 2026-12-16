import { COURSES } from "@/lib/constants";
import { coursePrice } from "@/lib/pricing";
import { IconsSprite } from "./_components/icons-sprite";
import { LandingPage } from "./_components/landing-page";

const courseSchema = {
	"@context": "https://schema.org",
	"@graph": COURSES.map((c) => ({
		"@type": "Course",
		name: `Financial Literacy Level ${c.level}: ${c.title}`,
		description: `${c.blurb} For ${c.gradeLabel}.`,
		educationalLevel: c.gradeLabel,
		inLanguage: ["en", "ml"],
		provider: {
			"@type": "Organization",
			name: "FinQuo Versity And Edutech Private Limited",
		},
		offers: {
			"@type": "Offer",
			price: String(coursePrice(c.id).payable),
			priceCurrency: "INR",
			category: "Paid",
		},
		hasCourseInstance: {
			"@type": "CourseInstance",
			courseMode: "Online",
		},
	})),
};

export default function Home() {
	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(courseSchema),
				}}
			/>
			<IconsSprite />
			<LandingPage />
		</>
	);
}
