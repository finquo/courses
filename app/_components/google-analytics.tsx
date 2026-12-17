"use client";

import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID ?? "GTM-PZHTB3Q5";

export default function GoogleAnalytics() {
	if (!GA_ID) return null;

	return (
		<>
			<Script
				async
				src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
				strategy="afterInteractive"
			/>
			<Script id="google-analytics" strategy="afterInteractive">{`
				window.dataLayer = window.dataLayer || [];
				function gtag(){dataLayer.push(arguments);}
				window.gtag = gtag;
				gtag('js', new Date());
				gtag('config', '${GA_ID}');
			`}</Script>
		</>
	);
}
