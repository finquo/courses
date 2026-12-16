"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { META_PIXEL_ID as ID } from "@/meta-pixel";

declare global {
	interface Window {
		fbq?: (...args: unknown[]) => void;
	}
}

function hasFbcCookie() {
	return document.cookie
		.split("; ")
		.some((entry) => entry.startsWith("_fbc="));
}

function captureFbclidCookie() {
	const fbclid = new URLSearchParams(window.location.search).get("fbclid");
	if (!fbclid || hasFbcCookie()) return;
	const value = `fb.1.${Date.now()}.${fbclid}`;
	const secure = window.location.protocol === "https:" ? "; Secure" : "";
	document.cookie = `_fbc=${value}; path=/; max-age=7776000; SameSite=Lax${secure}`;
}

export default function MetaPixel() {
	const path = usePathname();
	const first = useRef(true);

	useEffect(() => {
		void path;
		if (first.current) {
			first.current = false;
			return;
		}
		window.fbq?.("track", "PageView");
	}, [path]);

	useEffect(() => {
		const timer = window.setTimeout(captureFbclidCookie, 1500);
		return () => window.clearTimeout(timer);
	}, []);

	if (!ID) return null;

	return (
		<Script id="meta-pixel" strategy="afterInteractive">{`
			!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
			n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
			n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
			t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
			document,'script','https://connect.facebook.net/en_US/fbevents.js');
			fbq('init','${ID}'); fbq('track','PageView');
		`}</Script>
	);
}
