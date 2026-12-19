"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import {
	COURSES,
	INCLUDED,
	PHOTO_SLOTS,
	PRODUCT_SHOTS,
	STAFF_WHATSAPP_NUMBER,
	socials,
	TESTIMONIALS,
	type Testimonial,
	VIDEO_TESTIMONIAL,
	waLink,
} from "@/lib/constants";
import { COURSE_IDS, type CourseId } from "@/lib/course-ids";
import { trackMetaEvent } from "@/lib/meta-events";
import {
	BUNDLE_OFFER,
	coursePrice,
	courseStats,
	inr,
	ORIGINAL_PRICE_LABEL,
	PRICE_LABEL,
	paymentLink,
	quote,
	SAME_PRICE,
} from "@/lib/pricing";
import { Icon } from "./icon";
import { Brand, PriceBox } from "./ui";

const GRADES = [4, 5, 6, 7, 8, 9, 10, 11, 12];

const GENERAL_WA = waLink(
	"Hi Finquo Junior! I have a question about the recorded financial literacy courses.",
);

const levelVars = (color: string, on?: string) =>
	({ "--lc": color, "--on": on }) as CSSProperties;

const prefersReducedMotion = () =>
	window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function scrollToId(id: string) {
	const el = document.getElementById(id);
	if (!el) return;
	window.scrollTo({
		top: el.getBoundingClientRect().top + window.scrollY - 72,
		behavior: prefersReducedMotion() ? "auto" : "smooth",
	});
}

const goTo = (id: string) => (e: React.MouseEvent) => {
	e.preventDefault();
	scrollToId(id);
};

// Analytics hook: pushes events to window.dataLayer and forwards to GA4 when loaded.
function track(event: string, params: Record<string, unknown> = {}) {
	const w = window as Window & {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
	};
	w.dataLayer ??= [];
	w.dataLayer.push({ event, ...params });
	w.gtag?.("event", event, params);
}

function Stars({ n }: { n: number }) {
	return (
		<span className="stars" role="img" aria-label={`${n} out of 5 stars`}>
			{"★".repeat(n)}
		</span>
	);
}

function ReviewCard({ t, warm }: { t: Testimonial; warm?: boolean }) {
	return (
		<figure className={`rv-card ${warm ? "warm" : ""}`}>
			<Stars n={t.stars} />
			<blockquote>{t.quote}</blockquote>
			<figcaption className="rv-who">
				<img
					src={t.photo}
					alt=""
					width="44"
					height="44"
					loading="lazy"
				/>
				<span>
					<b>{t.name}</b>
					{t.detail}
				</span>
			</figcaption>
		</figure>
	);
}

export function LandingPage() {
	const [courseId, setCourseId] = useState(COURSES[0].id);
	const [mockId, setMockId] = useState(COURSES[0].id);
	const [fading, setFading] = useState(false);
	const [lang, setLang] = useState("Malayalam");
	const [search, setSearch] = useState("");
	const [grade, setGrade] = useState<number | null>(null);
	const [gradeDialogOpen, setGradeDialogOpen] = useState(false);
	const [gradeDialogClosing, setGradeDialogClosing] = useState(false);
	const closeTimerRef = useRef<number | null>(null);
	const [showAll, setShowAll] = useState(false);
	const [bundleIds, setBundleIds] = useState<CourseId[]>(
		COURSE_IDS.slice(0, 2),
	);
	const [scrolled, setScrolled] = useState(false);
	const [showSticky, setShowSticky] = useState(false);
	const [showSlots, setShowSlots] = useState(false);
	const pickerRef = useRef<HTMLDivElement>(null);
	const buyRef = useRef<HTMLDivElement>(null);

	const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
	const mock = COURSES.find((c) => c.id === mockId) ?? COURSES[0];

	// The pill over the hero photo cross-fades to the selected level.
	useEffect(() => {
		if (courseId === mockId) {
			setFading(false);
			return;
		}
		if (prefersReducedMotion()) {
			setMockId(courseId);
			return;
		}
		setFading(true);
		const timer = window.setTimeout(() => setMockId(courseId), 200);
		return () => window.clearTimeout(timer);
	}, [courseId, mockId]);

	useEffect(() => {
		setSearch(window.location.search);
		setShowSlots(window.location.hash === "#slots");
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener("scroll", onScroll, {
			passive: true,
		});
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const openGradeDialog = () => {
		if (closeTimerRef.current !== null) {
			window.clearTimeout(closeTimerRef.current);
			closeTimerRef.current = null;
		}
		setGradeDialogClosing(false);
		setGradeDialogOpen(true);
	};

	const closeGradeDialog = () => {
		if (!gradeDialogOpen || gradeDialogClosing) return;
		if (prefersReducedMotion()) {
			setGradeDialogOpen(false);
			setGradeDialogClosing(false);
			return;
		}
		setGradeDialogClosing(true);
		closeTimerRef.current = window.setTimeout(() => {
			setGradeDialogOpen(false);
			setGradeDialogClosing(false);
			closeTimerRef.current = null;
		}, 200);
	};

	useEffect(() => {
		return () => {
			if (closeTimerRef.current !== null) {
				window.clearTimeout(closeTimerRef.current);
			}
		};
	}, []);

	useEffect(() => {
		const targets = Array.from(
			document.querySelectorAll<HTMLElement>("[data-reveal]"),
		);
		if (targets.length === 0) return;
		if (
			prefersReducedMotion() ||
			typeof IntersectionObserver === "undefined"
		) {
			for (const el of targets) el.classList.add("is-visible");
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			},
			{ threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
		);
		for (const el of targets) observer.observe(el);
		return () => observer.disconnect();
	}, []);

	useEffect(() => {
		if (!gradeDialogOpen) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") closeGradeDialog();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [gradeDialogOpen, gradeDialogClosing]);

	// Sticky mobile bar: shown once the grade picker scrolls away, hidden over the buy card.
	useEffect(() => {
		const picker = pickerRef.current;
		const buy = buyRef.current;
		if (!picker || !buy) return;
		let pastPicker = false;
		let buyVisible = false;
		const sync = () => setShowSticky(pastPicker && !buyVisible);
		const io1 = new IntersectionObserver(([e]) => {
			pastPicker = !e.isIntersecting && e.boundingClientRect.top < 0;
			sync();
		});
		const io2 = new IntersectionObserver(([e]) => {
			buyVisible = e.isIntersecting;
			sync();
		});
		io1.observe(picker);
		io2.observe(buy);
		return () => {
			io1.disconnect();
			io2.disconnect();
		};
	}, []);

	useEffect(() => {
		const onClick = (e: MouseEvent) => {
			const el = (e.target as Element).closest<HTMLElement>("[data-ev]");
			if (!el?.dataset.ev) return;
			const ev = el.dataset.ev;
			track(ev, {
				level: el.dataset.level ?? String(course.level),
				language: lang,
			});
			if (ev === "enrol_click") {
				trackMetaEvent({
					event: "InitiateCheckout",
					customData: {
						contentIds: [course.id],
						value: coursePrice(course.id).payable,
						currency: "INR",
					},
				});
			} else if (
				ev === "bundle_enrol_click" &&
				!el.hasAttribute("aria-disabled")
			) {
				trackMetaEvent({
					event: "InitiateCheckout",
					customData: {
						contentIds: bundleIds,
						value: quote(bundleIds).payable,
						currency: "INR",
					},
				});
			} else if (ev === "whatsapp_click") {
				trackMetaEvent({ event: "Contact" });
			}
		};
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, [course.id, course.level, lang, bundleIds]);

	const selectCourse = (id: CourseId) => {
		setCourseId(id);
		setShowAll(false);
	};

	const onGrade = (g: number) => {
		const c = COURSES.find((x) => x.grades.includes(g));
		if (!c) return;
		setGrade(g);
		selectCourse(c.id);
		track("grade_selected", { grade: g, level: c.level });
	};

	const stats = courseStats(course.id);
	const courseSummaryParts = [
		stats.moduleCount > 0
			? `${stats.moduleCount} ${stats.moduleCount === 1 ? "module" : "modules"}`
			: null,
		stats.videoCount > 0
			? `${stats.videoCount} ${stats.videoCount === 1 ? "video" : "videos"}`
			: null,
		stats.durationLabel,
		stats.quizCount > 0
			? `${stats.quizCount} ${stats.quizCount === 1 ? "quiz" : "quizzes"}`
			: null,
	].filter((part): part is string => Boolean(part));
	const picked = COURSES.filter((c) => bundleIds.includes(c.id));
	const total = quote(picked.map((c) => c.id)).payable;
	// What the same courses cost bought one at a time.
	const full = picked.reduce((sum, c) => sum + coursePrice(c.id).payable, 0);
	const bundleReady = picked.length >= 2;

	const [lead, ...rest] = TESTIMONIALS;

	return (
		<>
			<header className={`top ${scrolled ? "scrolled" : ""}`}>
				<div className="wrap">
					<Brand />
					<nav className="nav" aria-label="Page sections">
						<a href="#courses">Courses</a>
						<a href="#course">Curriculum</a>
						<a href="#how">How it works</a>
						<a href="#teachers">Instructors</a>
						<a href="#reviews">Reviews</a>
						<a href="#faq">FAQ</a>
					</nav>
					<button
						type="button"
						className="btn btn-primary btn-sm"
						onClick={openGradeDialog}
					>
						Enroll
					</button>
				</div>
			</header>

			<main id="top">
				<section className="hero">
					<div className="wrap hero-grid">
						<div className="hero-copy">
							<h1>
								Teach your child how{" "}
								<span className="hl">money</span> works.
							</h1>
							<p className="lead">
								Recorded financial literacy courses for Grade 4
								to 12, in English or{" "}
								<span className="ml">മലയാളം</span>. Short video
								lessons, a quiz after every module and a
								certificate at the end. Parents can check
								progress on the portal as each module is
								finished. Learn from anywhere, in any time zone.
							</p>

							<div ref={pickerRef} style={{ marginTop: 26 }}>
								<button
									type="button"
									className="btn btn-primary"
									onClick={openGradeDialog}
								>
									Enroll Now
								</button>
							</div>
							<p className="taught">
								<span className="stack" aria-hidden="true">
									{COURSES.map((c) => (
										<img
											key={c.id}
											src={c.photo}
											alt=""
											width="40"
											height="40"
										/>
									))}
								</span>
								<span>
									One instructor teaches each level, from the
									first video to the last.
								</span>
							</p>
						</div>

						<div
							className={`stage ${fading ? "fading" : ""}`}
							style={levelVars(mock.color)}
						>
							<figure className="snap">
								<img
									src="/photos/hero.jpg"
									alt="A girl watching a lesson on a laptop at the dining table while her mother points at her notebook"
									width="1018"
									height="683"
									fetchPriority="high"
								/>
							</figure>
							<div className="win">
								<div className="win-top">
									<i />
									<i />
									<i />
									<span>app.finquo.ai</span>
								</div>
								<img
									src="/screens/desktop/video-hero.jpg"
									alt="The course player showing the Level 1 lesson Coins and notes, with the list of lessons in Module 1 beside it"
									width="1048"
									height="540"
								/>
							</div>
							<div className="phone">
								<img
									src="/screens/mobile/quiz.jpg"
									alt="The Module 1 quiz on a phone, question 1 of 5"
									width="390"
									height="844"
								/>
							</div>
							<div className="who">
								<img
									src={mock.photo}
									alt=""
									width="40"
									height="40"
								/>
								<span>
									<b>
										Level {mock.level}: {mock.title}
									</b>
									<small>with {mock.teacher}</small>
								</span>
							</div>
							<p className="note" aria-hidden="true">
								<svg
									aria-hidden="true"
									viewBox="0 0 40 34"
									fill="none"
									stroke="currentColor"
									strokeWidth="2.6"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M34 30C18 30 8 22 7 5" />
									<path d="M2 11l5-7 6 6" />
								</svg>
								real screens from the Level 1 course
							</p>
						</div>
					</div>
				</section>

				<section className="proof" aria-label="At a glance">
					<div className="wrap">
						<ul data-reveal="">
							<li>
								<b>1,200+</b>
								families enrolled
							</li>
							<li>
								<b>Learn from anywhere</b>
								GCC, Europe, the Americas and Asia
							</li>
							<li>
								<b>3 to 4 hours</b>
								of content in every course
							</li>
							<li>
								<b>Certificate</b>
								after 10 modules
							</li>
						</ul>
					</div>
				</section>

				<section className="sec" id="courses">
					<div className="wrap">
						<div className="sec-head" data-reveal="">
							<h2>Choose a level</h2>
							<p>
								Each level covers three school years. Every
								level costs the same, in either language.
							</p>
						</div>
						<div className="cards" data-reveal="">
							{COURSES.map((c) => {
								const s = courseStats(c.id);
								const hasStats =
									s.moduleCount > 0 ||
									s.videoCount > 0 ||
									Boolean(s.durationLabel) ||
									s.quizCount > 0;
								return (
									<article
										key={c.id}
										className={`card ${c.id === course.id ? "sel" : ""}`}
										style={levelVars(c.color, c.on)}
									>
										<div
											className="cover"
											aria-hidden="true"
										>
											<img
												className="ph"
												src={c.cover}
												alt=""
												width="960"
												height="539"
												loading="lazy"
											/>
											<small>Level {c.level}</small>
											<b>{c.title}</b>
										</div>
										<div className="card-body">
											<h3>
												Financial Literacy: Level{" "}
												{c.level}
											</h3>
											<p className="for">
												<img
													src={c.photo}
													alt=""
													width="36"
													height="36"
													loading="lazy"
												/>
												<span>
													For {c.gradeLabel}, taught
													by {c.teacher}
												</span>
											</p>
											<div className="tags">
												{hasStats ? (
													<>
														{s.moduleCount > 0 && (
															<span>
																<Icon id="i-book" />
																{s.moduleCount}{" "}
																{s.moduleCount ===
																1
																	? "module"
																	: "modules"}
															</span>
														)}
														{s.videoCount > 0 && (
															<span>
																<Icon id="i-video" />
																{s.videoCount}{" "}
																{s.videoCount ===
																1
																	? "video"
																	: "videos"}
															</span>
														)}
														{s.durationLabel && (
															<span>
																<Icon id="i-clock" />
																{
																	s.durationLabel
																}
															</span>
														)}
														{s.quizCount > 0 && (
															<span>
																<Icon id="i-quiz" />
																{s.quizCount}{" "}
																{s.quizCount ===
																1
																	? "quiz"
																	: "quizzes"}
															</span>
														)}
													</>
												) : (
													<span>
														<Icon id="i-clock" />
														Coming soon
													</span>
												)}
												<span>
													<Icon id="i-globe" />
													English or Malayalam
												</span>
											</div>
											<PriceBox id={c.id} />
										</div>
										<div className="card-acts">
											<button
												type="button"
												className="btn btn-primary btn-sm btn-block"
												onClick={() => {
													track("course_card_enrol", {
														level: c.level,
													});
													trackMetaEvent({
														event: "AddToCart",
														customData: {
															contentIds: [c.id],
															value: coursePrice(
																c.id,
															).payable,
															currency: "INR",
														},
													});
													openGradeDialog();
												}}
											>
												Enroll
											</button>
										</div>
									</article>
								);
							})}
						</div>

						<div className="bundle" id="bundle" data-reveal="">
							<div className="b-intro">
								<figure className="b-photo">
									<img
										src="/photos/siblings.jpg"
										alt="A sister and her younger brother sharing a tablet and laughing"
										width="800"
										height="537"
										loading="lazy"
									/>
									<figcaption>one course, shared</figcaption>
								</figure>
								<div>
									<h3>
										Children in different grades?{" "}
										{BUNDLE_OFFER
											? `Get ${BUNDLE_OFFER}.`
											: "Buy their courses together."}
									</h3>
									<p>
										Pick the levels you need. Brothers and
										sisters in the same level can share one
										course.
									</p>
								</div>
							</div>
							<fieldset className="b-pick">
								<legend className="sr">
									Courses in your bundle
								</legend>
								{COURSES.map((c) => (
									<label
										key={c.id}
										style={levelVars(c.color, c.on)}
									>
										<input
											type="checkbox"
											checked={bundleIds.includes(c.id)}
											onChange={() =>
												setBundleIds((ids) =>
													ids.includes(c.id)
														? ids.filter(
																(x) =>
																	x !== c.id,
															)
														: [...ids, c.id],
												)
											}
										/>
										<span>
											<b>
												Level {c.level}: {c.title}
											</b>
											<small>{c.gradeLabel}</small>
										</span>
									</label>
								))}
							</fieldset>
							<div className="b-total">
								<div
									className="b-sum"
									aria-live="polite"
									key={`${picked.length}-${total}`}
								>
									{bundleReady ? (
										<>
											<span className="price">
												{inr(total)}
											</span>{" "}
											for {picked.length} courses
											{full > total && (
												<>
													<br />
													<s>{inr(full)}</s>
													<span className="save">
														You save{" "}
														{inr(full - total)}
													</span>
												</>
											)}
										</>
									) : BUNDLE_OFFER ? (
										`Pick courses to get ${BUNDLE_OFFER}.`
									) : (
										"Pick at least 2 courses."
									)}
								</div>
								<a
									className="btn btn-primary btn-block"
									href={
										bundleReady
											? paymentLink(
													picked.map((c) => c.id),
													"IN",
													search,
												)
											: undefined
									}
									aria-disabled={
										bundleReady ? undefined : true
									}
									data-ev="bundle_enrol_click"
									data-level={picked
										.map((c) => c.level)
										.join("+")}
								>
									Purchase the bundle
								</a>
							</div>
						</div>
					</div>
				</section>

				<section
					id="course"
					aria-labelledby="d-title"
					style={levelVars(course.color, course.on)}
				>
					<div className="d-head">
						<div className="wrap">
							<div
								className="lvsw"
								role="tablist"
								aria-label="Course level"
							>
								{COURSES.map((x) => (
									<button
										key={x.id}
										type="button"
										role="tab"
										aria-selected={x.id === course.id}
										style={levelVars(x.color, x.on)}
										onClick={() => {
											selectCourse(x.id);
											track("level_switch", {
												level: x.level,
											});
											trackMetaEvent({
												event: "ViewContent",
												customData: {
													contentIds: [x.id],
													value: coursePrice(x.id)
														.payable,
													currency: "INR",
												},
											});
										}}
									>
										Level {x.level}
										<small>{x.gradeLabel}</small>
									</button>
								))}
							</div>
							<div className="d-head-body" key={course.id}>
								<h2 id="d-title">
									Financial Literacy Level {course.level}:{" "}
									{course.title}
								</h2>
								<p className="blurb">{course.blurb}</p>
								<div className="d-facts">
									<span>
										<Icon id="i-user" />
										<span>
											For <b>{course.gradeLabel}</b>
										</span>
									</span>
									<span>
										<Icon id="i-video" />
										<span>
											{courseSummaryParts.length > 0 ? (
												courseSummaryParts.join(" · ")
											) : (
												<b>Coming soon</b>
											)}
										</span>
									</span>
									<span>
										<Icon id="i-globe" />
										<span>
											<b>English</b> or <b>Malayalam</b>
										</span>
									</span>
									<span>
										<Icon id="i-cert" />
										<span>
											<b>Certificate</b> on completion
										</span>
									</span>
								</div>
							</div>
						</div>
					</div>
					<div className="wrap d-grid">
						<aside className="d-aside">
							<div className="buy" id="buy" ref={buyRef}>
								<div className="buy-top" />
								<div className="buy-in">
									<h3>
										Level {course.level}: {course.title}
									</h3>
									<PriceBox id={course.id} />
									<fieldset className="lang">
										<legend>Course language</legend>
										{["Malayalam", "English"].map((l) => {
											const comingSoon = l === "English";
											return (
												<label key={l}>
													<input
														type="radio"
														name="lang"
														value={l}
														checked={lang === l}
														disabled={comingSoon}
														onChange={() => {
															setLang(l);
															track(
																"language_selected",
																{
																	language: l,
																	level: course.level,
																},
															);
														}}
													/>
													<span>
														{l}
														{comingSoon ? (
															<small>
																Coming soon
															</small>
														) : (
															<small lang="ml">
																മലയാളം
															</small>
														)}
													</span>
												</label>
											);
										})}
									</fieldset>
									<a
										className="btn btn-primary btn-block"
										href={paymentLink(
											[course.id],
											"IN",
											search,
										)}
										data-ev="enrol_click"
										data-level={course.level}
									>
										Enroll Level {course.level} now
									</a>
									<a
										className="btn btn-quiet btn-block"
										href={waLink(
											`Hi Finquo Junior! I have a question about Financial Literacy Level ${course.level} (${course.gradeLabel}).`,
										)}
										target="_blank"
										rel="noopener"
										data-ev="whatsapp_click"
										data-level={course.level}
									>
										<Icon id="i-wa" />
										Ask a question
									</a>
									<p className="fine">
										One-time payment with 2 years of access.
										Purchases are non-refundable (
										<a href="/policies#refunds">policy</a>
										).
									</p>
									<div className="incl">
										<p>This course includes</p>
										<ul
											style={{
												display: "grid",
												gap: 10,
											}}
										>
											{INCLUDED.map((item) => (
												<li key={item.text}>
													<Icon id={item.icon} />
													{item.text}
												</li>
											))}
										</ul>
									</div>
								</div>
							</div>
						</aside>

						<div className="d-main tab-panel" key={course.id}>
							<div>
								<h3>What your child will learn</h3>
								<ul className="learn">
									{course.outcomes.map((o) => (
										<li key={o}>
											<Icon id="i-check" />
											{o}
										</li>
									))}
								</ul>
							</div>
							<div>
								<h3>Course content</h3>
								<p className="c-meta">
									{courseSummaryParts.length > 0
										? `${courseSummaryParts.join(", ")} in total.`
										: "Course content coming soon."}
								</p>
								<ol
									key={course.id}
									className={`mods ${showAll ? "" : "collapsed"}`}
								>
									{course.modules.map((m, i) =>
										course.lessons ? (
											<li className="has-l" key={m}>
												<details>
													<summary>
														<span className="mn">
															{i + 1}
														</span>
														<span>{m}</span>
														<span className="mx">
															Lessons
															<Icon
																id="i-chev"
																className="ic chev"
															/>
														</span>
													</summary>
													<ul className="lsn">
														{course.lessons[i].map(
															(l) => (
																<li key={l}>
																	<Icon id="i-play" />
																	{l}
																</li>
															),
														)}
														<li>
															<Icon id="i-quiz" />
															Module quiz
														</li>
													</ul>
												</details>
											</li>
										) : (
											<li key={m}>
												<span className="mn">
													{i + 1}
												</span>
												<span>{m}</span>
												<span className="mx">
													<Icon id="i-quiz" />
													Quiz
												</span>
											</li>
										),
									)}
								</ol>
								<button
									type="button"
									className="more"
									aria-expanded={showAll}
									onClick={() => setShowAll((v) => !v)}
								>
									{showAll
										? "Show fewer modules"
										: "Show all 10 modules"}
								</button>
							</div>
							<div>
								<h3>Instructor</h3>
								<div className="inst">
									<img
										className="av"
										src={course.photo}
										alt=""
										width="64"
										height="64"
										loading="lazy"
									/>
									<div>
										<b>{course.teacher}</b>
										<small>
											Finquo Junior Master Mentor
										</small>
										<p>{course.bio}</p>
									</div>
								</div>
							</div>
							<div>
								<h3>What you need</h3>
								<ul className="req">
									<li>
										<Icon id="i-check" />A phone, tablet or
										computer with internet
									</li>
									<li>
										<Icon id="i-check" />
										Best for students in {course.gradeLabel}
									</li>
								</ul>
							</div>
						</div>
					</div>
				</section>

				<section className="sec" id="inside">
					<div className="wrap">
						<div className="sec-head" data-reveal="">
							<h2>See inside the course</h2>
							<p>
								What your child sees in each lesson, and how you
								track their progress on the portal.
							</p>
						</div>
						<div className="shots" data-reveal="">
							{PRODUCT_SHOTS.map((s) => (
								<figure
									key={s.src}
									className={`shot ${s.shape === "wide" ? "wide" : "phone-s"} ${s.smOnly ? "sm-only" : ""}`}
								>
									<img
										src={s.src}
										alt={s.alt}
										width={s.w}
										height={s.h}
										loading="lazy"
									/>
									<figcaption>{s.caption}</figcaption>
								</figure>
							))}
							{showSlots &&
								PHOTO_SLOTS.map((label) => (
									<figure className="shot" key={label}>
										<div className="slot">
											<b>Screenshot needed</b>
											{label}
										</div>
										<figcaption>{label}</figcaption>
									</figure>
								))}
						</div>
					</div>
				</section>

				<section className="sec alt" id="how">
					<div className="wrap">
						<div className="sec-head" data-reveal="">
							<h2>How the course works</h2>
							<p>
								The same simple path in every level, so your
								child always knows what comes next.
							</p>
						</div>
						<div className="how-grid" data-reveal="">
							<figure className="how-photo">
								<img
									src="/photos/parent.jpg"
									alt="A father smiling at his phone while his daughter leans over the sofa to look, holding her notebook"
									width="900"
									height="689"
									loading="lazy"
								/>
								<figcaption>
									check students progress after every module
								</figcaption>
							</figure>
							<ol className="steps">
								<li className="step">
									<span className="n">1</span>
									<h3>Enroll and get a login</h3>
									<p>
										Pick the level and language. We share
										your child's login after you enroll.
									</p>
								</li>
								<li className="step">
									<span className="n">2</span>
									<h3>Watch the lessons</h3>
									<p>
										5 to 6 short videos in each module, with
										real-life examples.
									</p>
								</li>
								<li className="step">
									<span className="n">3</span>
									<h3>Pass the module quiz</h3>
									<p>
										5 questions at the end of each module. A
										score of 4 unlocks the next one.
									</p>
								</li>
								<li className="step">
									<span className="n">4</span>
									<h3>Earn the certificate</h3>
									<p>
										Finish all 10 modules to receive a
										Finquo Junior certificate.
									</p>
								</li>
							</ol>
						</div>
						<ul className="rules">
							<li>
								<Icon id="i-lock" />
								On a first watch, the video can't be skipped
								ahead. Rewinding is always allowed.
							</li>
							<li>
								<Icon id="i-retry" />
								Quizzes can be retried, and correct answers are
								kept.
							</li>
							<li>
								<Icon id="i-device" />
								Works on phone, tablet or laptop in any country,
								with speed and quality controls for slow data.
							</li>
							<li>
								<Icon id="i-report" />
								Parents can see the student's activity &amp;
								progress on the portal
							</li>
						</ul>
					</div>
				</section>

				<section className="sec" id="teachers">
					<div className="wrap">
						<div className="sec-head" data-reveal="">
							<h2>Meet the instructors</h2>
							<p>
								One instructor teaches each level, from the
								first video to the last.
							</p>
						</div>
						<div className="teachers" data-reveal="">
							{COURSES.map((c) => (
								<article
									className="t-card"
									key={c.id}
									style={levelVars(c.color, c.on)}
								>
									<div className="t-phw">
										<img
											className="t-ph"
											src={c.portrait}
											alt={c.teacher}
											width="320"
											height="429"
											loading="lazy"
										/>
									</div>
									<div className="t-in">
										<span className="t-lv">
											Level {c.level}
										</span>
										<b>{c.teacher}</b>
										<small>
											Teaches Level {c.level},{" "}
											{c.gradeLabel}
										</small>
										<p>{c.bio}</p>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="sec alt">
					<div className="wrap">
						<div className="sec-head" data-reveal="">
							<h2>Recorded course or live classes?</h2>
							<p>
								Both are run by the Finquo Junior team. The
								recorded course is the easiest place to start.
							</p>
						</div>
						<div className="compare" data-reveal="">
							<article className="plan on">
								<span className="flag">This course</span>
								<h3>Recorded course</h3>
								<div className="pricebox">
									<div className="row">
										<span className="price">
											{PRICE_LABEL}
										</span>
										<span className="gst">incl. GST</span>
									</div>
								</div>
								<dl>
									<div>
										<dt>Format</dt>
										<dd>Recorded videos and quizzes</dd>
									</div>
									<div>
										<dt>Schedule</dt>
										<dd>Any time, self-paced</dd>
									</div>
									<div>
										<dt>Grades</dt>
										<dd>Grade 4 to 12</dd>
									</div>
									<div>
										<dt>Language</dt>
										<dd>English or Malayalam</dd>
									</div>
									<div>
										<dt>Access</dt>
										<dd>2 years</dd>
									</div>
									<div>
										<dt>Certificate</dt>
										<dd>Yes</dd>
									</div>
								</dl>
								<button
									type="button"
									className="btn btn-primary btn-block"
									onClick={openGradeDialog}
								>
									Choose a level
								</button>
							</article>
							<article className="plan">
								<h3>Live 1-on-1 programme</h3>
								<div className="pricebox">
									<div className="row">
										<span className="price">₹29,000</span>
										<span className="gst">+ GST</span>
									</div>
								</div>
								<dl>
									<div>
										<dt>Format</dt>
										<dd>20 live sessions with a mentor</dd>
									</div>
									<div>
										<dt>Schedule</dt>
										<dd>One hour a week</dd>
									</div>
									<div>
										<dt>Grades</dt>
										<dd>Grade 5 to 8</dd>
									</div>
									<div>
										<dt>Extras</dt>
										<dd>Worksheets, capstone, bonus</dd>
									</div>
									<div>
										<dt>Parent reports</dt>
										<dd>Yes</dd>
									</div>
									<div>
										<dt>Certificate</dt>
										<dd>Yes</dd>
									</div>
								</dl>
								<a
									className="btn btn-quiet btn-block"
									href="https://finquo.ai"
									target="_blank"
									rel="noopener"
								>
									See the live programme
								</a>
							</article>
						</div>
					</div>
				</section>

				<section className="sec" id="reviews">
					<div className="wrap">
						<div className="sec-head" data-reveal="">
							<h2>What parents say</h2>
							<p>
								Families who have learned with Finquo Junior, in
								their own words.
							</p>
							<p className="rv-src">
								These families learned in our live 1-on-1
								programme.
							</p>
						</div>
						<figure className="review" data-reveal="">
							<blockquote>{lead.quote}</blockquote>
							<figcaption>
								<img
									src={lead.photo}
									alt=""
									width="54"
									height="54"
									loading="lazy"
								/>
								<Stars n={lead.stars} />
								<span>
									<b>{lead.name}</b>, {lead.detail}
								</span>
							</figcaption>
						</figure>
						<div className="rv-wall" data-reveal="">
							<div className="rv-col">
								<a
									className="rv-video"
									href={VIDEO_TESTIMONIAL.url}
									target="_blank"
									rel="noopener"
									data-ev="video_testimonial_click"
								>
									<span className="vt">
										<img
											src={VIDEO_TESTIMONIAL.thumb}
											alt=""
											width="168"
											height="296"
											loading="lazy"
										/>
										<span className="pl">
											<Icon id="i-play" className="" />
										</span>
									</span>
									<span className="cap">
										<b>{VIDEO_TESTIMONIAL.title}</b>
										<span>{VIDEO_TESTIMONIAL.text}</span>
										<em>Watch the video</em>
									</span>
								</a>
								<ReviewCard t={rest[0]} />
							</div>
							<div className="rv-col">
								<ReviewCard t={rest[1]} warm />
								<ReviewCard t={rest[2]} />
							</div>
							<div className="rv-col">
								{rest.slice(3).map((t) => (
									<ReviewCard key={t.name} t={t} />
								))}
							</div>
						</div>
					</div>
				</section>

				<section className="sec alt" id="faq">
					<div className="wrap">
						<div className="sec-head" data-reveal="">
							<h2>Questions parents ask</h2>
						</div>
						<div className="faq" data-reveal="">
							<details>
								<summary>
									Which level should my child take?
								</summary>
								<p>
									Level 1 is for Grade 4 to 6, Level 2 for
									Grade 7 to 9 and Level 3 for Grade 10 to 12.
									Tap your child's grade at the top of the
									page to see the right course.
								</p>
							</details>
							<details>
								<summary>How much does a course cost?</summary>
								<p>
									The regular price is {ORIGINAL_PRICE_LABEL}{" "}
									+ GST per course. The offer price is{" "}
									{PRICE_LABEL} per course, including GST.
									{SAME_PRICE &&
										" It's the same for every level and both languages."}
								</p>
							</details>
							<details>
								<summary>
									Is the price the same in every country?
								</summary>
								<p>
									Yes. The price is the same wherever you
									live, for every level and both languages.
								</p>
							</details>
							<details>
								<summary>
									Is there a discount for more than one
									course?
								</summary>
								<p>
									{BUNDLE_OFFER
										? `Yes. Buy courses together and get ${BUNDLE_OFFER}, for example one level for each child.`
										: "You can buy several courses together, for example one level for each child."}{" "}
									<a href="#bundle">Build a bundle</a>.
								</p>
							</details>
							<details>
								<summary>
									Can brothers and sisters share one course?
								</summary>
								<p>
									Yes. Brothers and sisters can share one
									purchase of a course.
								</p>
							</details>
							<details>
								<summary>How long do we have access?</summary>
								<p>
									2 years from the day you enroll. Your child
									can rewatch any video during that time.
								</p>
							</details>
							<details>
								<summary>How long are the videos?</summary>
								<p>
									Each course has 3 to 4 hours of video, split
									into 5 to 6 short videos per module.
								</p>
							</details>
							<details>
								<summary>
									Is the Malayalam course the same as the
									English one?
								</summary>
								<p>
									Yes. Both have the same 10 modules, quizzes
									and certificate. Choose the language your
									child understands best.
								</p>
							</details>
							<details>
								<summary>Are the classes live?</summary>
								<p>
									No. These are recorded courses, so your
									child can learn any time. For weekly live
									1-on-1 classes with a mentor, see our{" "}
									<a
										href="https://finquo.ai"
										target="_blank"
										rel="noopener"
									>
										live programme
									</a>
									.
								</p>
							</details>
							<details>
								<summary>How do the quizzes work?</summary>
								<p>
									Each module ends with 5 questions. A score
									of 4 unlocks the next module. Your child can
									retry, and their correct answers are kept.
								</p>
							</details>
							<details>
								<summary>Will parents see progress?</summary>
								<p>
									Yes. Parents can see the student's activity
									and progress on the portal.
								</p>
							</details>
							<details>
								<summary>
									Will my child get a certificate?
								</summary>
								<p>
									Yes. After finishing all 10 modules and
									passing every quiz, your child receives a
									Finquo Junior certificate.
								</p>
							</details>
							<details>
								<summary>Can I get a refund?</summary>
								<p>
									No. Course purchases are non-refundable, so
									please check the curriculum and ask us any
									questions before you enroll. See our{" "}
									<a href="/policies#refunds">
										refund policy
									</a>
									.
								</p>
							</details>
							<details>
								<summary>What do we need to start?</summary>
								<p>
									Any phone, tablet or computer with internet.
									After you enroll, your child gets a login
									and can start straight away.
								</p>
							</details>
							<details>
								<summary>I have another question.</summary>
								<p>
									Message us on{" "}
									<a
										href={GENERAL_WA}
										target="_blank"
										rel="noopener"
										data-ev="whatsapp_click"
									>
										WhatsApp
									</a>
									, call{" "}
									<a href="tel:+919745001121">
										+91 97450 01121
									</a>
									, or email{" "}
									<a href="mailto:info@finquo.ai">
										info@finquo.ai
									</a>
									.
								</p>
							</details>
						</div>
					</div>
				</section>

				<section className="closing">
					<svg className="cl-star" aria-hidden="true">
						<use href="#logo" />
					</svg>
					<div className="wrap" data-reveal="">
						<div>
							<h2>Start with the right level today.</h2>
							<p>
								{PRICE_LABEL} per course, including GST. One
								payment, 2 years of access, no subscription.
							</p>
						</div>
						<div className="btns">
							<button
								type="button"
								className="btn btn-primary"
								onClick={openGradeDialog}
							>
								Choose a level
							</button>
							<a
								className="btn btn-quiet"
								href={GENERAL_WA}
								target="_blank"
								rel="noopener"
								data-ev="whatsapp_click"
							>
								<Icon id="i-wa" className="" />
								Ask on WhatsApp
							</a>
						</div>
					</div>
				</section>
			</main>

			<footer>
				<div className="wrap">
					<div className="cols">
						<div>
							<Brand />
							<p
								style={{
									marginTop: 14,
									maxWidth: "38ch",
								}}
							>
								Recorded financial literacy courses for Grade 4
								to 12, in English and Malayalam.
							</p>
						</div>
						<div>
							<h4>Contact</h4>
							<p>
								<a href={`mailto:${socials.email}`}>
									{socials.email}
								</a>
							</p>
							<p>Phone and WhatsApp</p>
							<p>
								<a href="tel:+919745001121">+91 97450 01121</a>
							</p>
							<p>
								<a href="tel:+971543689895">+971 54 368 9895</a>
							</p>
						</div>
						<div>
							<h4>More from Finquo</h4>
							<p>
								<a
									href={socials.website}
									target="_blank"
									rel="noopener"
								>
									Live 1-on-1 programme
								</a>
							</p>
							<p>
								<a
									href="https://webinar.finquo.ai"
									target="_blank"
									rel="noopener"
								>
									Free webinar
								</a>
							</p>
							<p>
								<a
									href="https://finquo.ai/mentors"
									target="_blank"
									rel="noopener"
								>
									Mentors
								</a>
							</p>
							<p>
								<a
									href={socials.instagram}
									target="_blank"
									rel="noopener"
								>
									Instagram
								</a>
							</p>
							<p>
								<a
									href={socials.youtube}
									target="_blank"
									rel="noopener"
								>
									YouTube
								</a>
							</p>
						</div>
					</div>
					<p className="legal">
						© 2026 FinQuo Versity And Edutech Private Limited. All
						rights reserved.{" "}
						<a
							href="/policies"
							style={{
								textDecoration: "underline",
							}}
						>
							Terms, privacy and refund policy
						</a>
					</p>
				</div>
			</footer>

			<div
				className={`sticky ${showSticky ? "show" : ""}`}
				style={levelVars(course.color, course.on)}
			>
				<div>
					<span className="nm">
						Level {course.level}: {course.title}
					</span>
					<b>{inr(coursePrice(course.id).payable)}</b>{" "}
					<span className="gst">incl. GST</span>
				</div>
				<a
					className="btn btn-primary"
					href="#course"
					onClick={goTo("course")}
				>
					Enroll
				</a>
			</div>

			<a
				className="wa-float"
				href={waLink(
					"Hi Finquo Junior! I'd like to get more information about the recorded courses.",
					STAFF_WHATSAPP_NUMBER,
				)}
				target="_blank"
				rel="noopener"
				aria-label="Chat with us on WhatsApp"
				data-ev="whatsapp_click"
			>
				<Icon id="i-wa" />
				<span className="sr">Chat with us on WhatsApp</span>
			</a>

			{gradeDialogOpen && (
				<div
					className={`grade-modal-backdrop ${gradeDialogClosing ? "is-closing" : ""}`}
				>
					<button
						type="button"
						className="grade-modal-dismiss"
						aria-label="Close grade selector"
						onClick={closeGradeDialog}
					/>
					<div
						className="grade-modal"
						role="dialog"
						aria-modal="true"
						aria-labelledby="grade-modal-title"
					>
						<div className="grade-modal-head">
							<h2 id="grade-modal-title">
								What's your child's grade/class?
							</h2>
							<button
								type="button"
								className="grade-modal-close"
								aria-label="Close"
								onClick={closeGradeDialog}
							>
								×
							</button>
						</div>
						<p className="grade-modal-sub">
							Tap a grade to jump to the right course level.
						</p>
						<fieldset
							className="chips"
							aria-labelledby="grade-modal-title"
							style={{
								border: 0,
								padding: 0,
								marginInline: 0,
							}}
						>
							{GRADES.map((g) => {
								const c = COURSES.find((x) =>
									x.grades.includes(g),
								);
								return (
									<button
										key={g}
										type="button"
										className="chip"
										aria-label={`Grade ${g}`}
										aria-pressed={grade === g}
										style={
											c
												? levelVars(c.color, c.on)
												: undefined
										}
										onClick={() => {
											onGrade(g);
											closeGradeDialog();
											window.setTimeout(
												() => scrollToId("course"),
												210,
											);
										}}
									>
										{g}
									</button>
								);
							})}
						</fieldset>
						<div className="grade-modal-foot">
							<button
								type="button"
								className="btn btn-quiet btn-sm"
								onClick={closeGradeDialog}
							>
								Close
							</button>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
