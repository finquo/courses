import type { Metadata } from "next";
import { BUNDLE_OFFER, PRICE_LABEL } from "@/lib/pricing";
import { IconsSprite } from "../_components/icons-sprite";
import { Brand } from "../_components/ui";

export const metadata: Metadata = {
	title: "Finquo Junior | Terms, privacy and refund policy",
	description:
		"Terms of purchase, access, sharing, refund and privacy policy for Finquo Junior recorded courses.",
};

export default function PoliciesPage() {
	return (
		<>
			<IconsSprite />
			<header
				className="top"
				style={{
					position: "sticky",
					background: "rgba(255, 255, 255, .94)",
				}}
			>
				<div className="wrap">
					<Brand href="/" />
					<a className="btn btn-quiet btn-sm" href="/">
						Back to courses
					</a>
				</div>
			</header>

			<div
				style={{
					background: "#f5f4fb",
					padding: "40px 0 32px",
				}}
			>
				<div className="wrap" style={{ maxWidth: 760 }}>
					<h1
						style={{
							fontSize: "clamp(32px, 7vw, 46px)",
							lineHeight: 1.08,
							letterSpacing: "-0.035em",
						}}
					>
						Terms, privacy and refund policy
					</h1>
					<p
						style={{
							marginTop: 10,
							color: "var(--muted)",
							fontSize: 15,
						}}
					>
						For Finquo Junior recorded courses. Last updated 10
						December 2026.
					</p>
					<ul
						style={{
							display: "flex",
							flexWrap: "wrap",
							gap: 8,
							marginTop: 20,
							padding: 0,
							listStyle: "none",
						}}
					>
						{[
							["#purchase", "Purchase and pricing"],
							["#access", "Access"],
							["#sharing", "Sharing"],
							["#refunds", "Refunds"],
							["#certificate", "Certificate"],
							["#privacy", "Privacy"],
							["#contact", "Contact"],
						].map(([href, label]) => (
							<li key={href}>
								<a
									href={href}
									style={{
										display: "inline-flex",
										alignItems: "center",
										minHeight: 40,
										padding: "0 14px",
										borderRadius: 10,
										background: "#fff",
										boxShadow:
											"inset 0 0 0 1px var(--line)",
										textDecoration: "none",
										color: "var(--ink)",
										fontSize: 15,
										fontWeight: 600,
									}}
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</div>
			</div>

			<main
				style={{
					maxWidth: 760,
					margin: "0 auto",
					padding: "0 16px",
				}}
			>
				<section
					id="purchase"
					style={{
						padding: "32px 0 8px",
						borderBottom: "1px solid var(--line)",
					}}
				>
					<h2
						style={{
							margin: "0 0 12px",
							fontSize: 25,
						}}
					>
						Purchase and pricing
					</h2>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						Finquo Junior recorded courses are sold by FinQuo
						Versity And Edutech Private Limited (&quot;Finquo&quot;,
						&quot;we&quot;).
					</p>
					<ul
						style={{
							margin: "0 0 14px",
							paddingLeft: 22,
							color: "var(--ink-2)",
							listStyle: "disc",
						}}
					>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							Each course costs{" "}
							<b
								style={{
									color: "var(--ink)",
								}}
							>
								{PRICE_LABEL}, including GST
							</b>
							, paid once. There is no subscription.
						</li>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							The price is the{" "}
							<b
								style={{
									color: "var(--ink)",
								}}
							>
								same in every country
							</b>
							, for every level and for both languages (English
							and Malayalam).
						</li>
						{BUNDLE_OFFER && (
							<li
								style={{
									marginBottom: 6,
								}}
							>
								Buy courses together and get{" "}
								<b
									style={{
										color: "var(--ink)",
									}}
								>
									{BUNDLE_OFFER}
								</b>
								.
							</li>
						)}
						<li
							style={{
								marginBottom: 6,
							}}
						>
							Offer prices may change in the future. The price you
							pay is the one shown when you enroll.
						</li>
					</ul>
				</section>

				<section
					id="access"
					style={{
						padding: "32px 0 8px",
						borderBottom: "1px solid var(--line)",
					}}
				>
					<h2
						style={{
							margin: "0 0 12px",
							fontSize: 25,
						}}
					>
						Access
					</h2>
					<ul
						style={{
							margin: "0 0 14px",
							paddingLeft: 22,
							color: "var(--ink-2)",
							listStyle: "disc",
						}}
					>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							We share your child&apos;s login after your payment
							is confirmed.
						</li>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							Each course gives{" "}
							<b
								style={{
									color: "var(--ink)",
								}}
							>
								2 years of access
							</b>{" "}
							from the date you enroll. During that time your
							child can watch and rewatch every video.
						</li>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							The course works on a phone, tablet or computer with
							an internet connection.
						</li>
					</ul>
				</section>

				<section
					id="sharing"
					style={{
						padding: "32px 0 8px",
						borderBottom: "1px solid var(--line)",
					}}
				>
					<h2
						style={{
							margin: "0 0 12px",
							fontSize: 25,
						}}
					>
						Sharing
					</h2>
					<ul
						style={{
							margin: "0 0 14px",
							paddingLeft: 22,
							color: "var(--ink-2)",
							listStyle: "disc",
						}}
					>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							<b
								style={{
									color: "var(--ink)",
								}}
							>
								Brothers and sisters can share one purchase
							</b>{" "}
							of a course.
						</li>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							Please don&apos;t share login details with anyone
							outside your family.
						</li>
					</ul>
				</section>

				<section
					id="refunds"
					style={{
						padding: "32px 0 8px",
						borderBottom: "1px solid var(--line)",
					}}
				>
					<h2
						style={{
							margin: "0 0 12px",
							fontSize: 25,
						}}
					>
						Refunds
					</h2>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						<b
							style={{
								color: "var(--ink)",
							}}
						>
							Course purchases are non-refundable.
						</b>{" "}
						Once a course is bought, we can&apos;t refund it, in
						full or in part.
					</p>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						Before you enroll, please read the course curriculum on
						our page and contact us with any questions. We&apos;re
						happy to help you choose the right level.
					</p>
				</section>

				<section
					id="certificate"
					style={{
						padding: "32px 0 8px",
						borderBottom: "1px solid var(--line)",
					}}
				>
					<h2
						style={{
							margin: "0 0 12px",
							fontSize: 25,
						}}
					>
						Certificate
					</h2>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						Your child receives a Finquo Junior certificate after
						finishing all 10 modules and passing every module quiz.
						A quiz is passed with a score of 4 out of 5, and quizzes
						can be retried.
					</p>
				</section>

				<section
					id="privacy"
					style={{
						padding: "32px 0 8px",
						borderBottom: "1px solid var(--line)",
					}}
				>
					<h2
						style={{
							margin: "0 0 12px",
							fontSize: 25,
						}}
					>
						Privacy
					</h2>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						We collect only what we need to run the course:
					</p>
					<ul
						style={{
							margin: "0 0 14px",
							paddingLeft: 22,
							color: "var(--ink-2)",
							listStyle: "disc",
						}}
					>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							the parent&apos;s name and contact details, to
							enroll you and send progress reports
						</li>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							the child&apos;s name, for their login and
							certificate
						</li>
						<li
							style={{
								marginBottom: 6,
							}}
						>
							course progress and quiz results, to unlock modules
							and prepare parent reports.
						</li>
					</ul>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						We use this information only to provide the course and
						support you. We don&apos;t sell personal information.
					</p>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						To ask for a copy of your information, correct it, or
						delete it, email{" "}
						<a
							href="mailto:info@finquo.ai"
							style={{
								color: "var(--primary)",
							}}
						>
							info@finquo.ai
						</a>
						.
					</p>
				</section>

				<section
					id="contact"
					style={{
						padding: "32px 0 56px",
					}}
				>
					<h2
						style={{
							margin: "0 0 12px",
							fontSize: 25,
						}}
					>
						Contact
					</h2>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						Email{" "}
						<a
							href="mailto:info@finquo.ai"
							style={{
								color: "var(--primary)",
							}}
						>
							info@finquo.ai
						</a>{" "}
						(info@finquo.ai)
					</p>
					<p
						style={{
							margin: "0 0 14px",
							color: "var(--ink-2)",
						}}
					>
						Phone and WhatsApp: +91 97450 01121, +971 54 368 9895
					</p>
				</section>
			</main>

			<footer>
				<div
					className="wrap"
					style={{
						maxWidth: 760,
						paddingBottom: 40,
					}}
				>
					<p
						className="legal"
						style={{
							marginTop: 0,
						}}
					>
						© 2026 FinQuo Versity And Edutech Private Limited. All
						rights reserved.
					</p>
				</div>
			</footer>
		</>
	);
}
