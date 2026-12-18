import type { Metadata } from "next";
import "./globals.css";
import { appOrigin } from "@/lib/app-url";
import { PRICE_LABEL } from "@/lib/pricing";
import Clarity from "./_components/clarity";
import GoogleAnalytics from "./_components/google-analytics";
import MetaPixel from "./_components/meta-pixel";

const title = "Finquo Junior | Recorded Financial Literacy Courses";
const description = `Recorded financial literacy courses for Grade 4 to 12 in English and Malayalam. 10 modules, 3 to 4 hours of video, quizzes, progress tracking and a certificate, with 2 years of access. ${PRICE_LABEL} including GST.`;

// Social crawlers need absolute image URLs.
export const metadata: Metadata = {
	metadataBase: new URL(appOrigin(process.env.PRODUCTION_URL)),
	title,
	description,
	openGraph: {
		type: "website",
		images: [
			{
				url: "/banner-blobs.png",
				width: 1200,
				height: 630,
				alt: "Finquo Junior",
			},
		],
		siteName: "Finquo Junior",
		title: "Financial literacy courses for Grade 4 to 12 | Finquo Junior",
		description: `Recorded video courses with quizzes, progress tracking and a certificate. English or Malayalam, 2 years of access, ${PRICE_LABEL} per course.`,
	},
	twitter: {
		card: "summary_large_image",
		images: ["/banner-blobs.png"],
	},
	icons: { icon: "/favicon.png" },
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en">
			<head>
				<meta name="theme-color" content="#f8f4ec" />
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin=""
				/>
				<link
					href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Caveat:wght@600;700&family=Noto+Sans+Malayalam:wght@500;700&display=swap"
					rel="stylesheet"
				/>
			</head>
			<body>
				{children}
				<MetaPixel />
				<GoogleAnalytics />
				<Clarity />
			</body>
		</html>
	);
}
