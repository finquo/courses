import { COURSE_IDS, type CourseId } from "./course-ids";

export const WHATSAPP_NUMBER = "919745001121";

export type Course = {
	/** Matches the key in the app's pricing data. */
	id: CourseId;
	level: number;
	grades: number[];
	gradeLabel: string;
	color: string;
	on: string;
	title: string;
	blurb: string;
	teacher: string;
	photo: string;
	portrait: string;
	cover: string;
	bio: string;
	outcomes: string[];
	modules: string[];
	/** Lesson titles per module. Only Level 1 is uploaded so far. */
	lessons?: string[][];
};

export const COURSES: Course[] = [
	{
		id: COURSE_IDS[0],
		level: 1,
		grades: [4, 5, 6],
		gradeLabel: "Grade 4 to 6",
		color: "var(--l1)",
		on: "var(--ink)",
		title: "Money Basics",
		blurb: "Where money comes from, how to save it and how to spend it wisely.",
		teacher: "Mazina Thameem P",
		photo: "/mentors/mazina.jpg",
		portrait: "/mentors/mazina-full.jpg",
		cover: "/photos/l1.jpg",
		bio: "Master's in Educational Psychology, specialising in play-based and alternate education and learning experience design.",
		outcomes: [
			"Tell needs from wants before buying",
			"Save up for a goal and make a simple budget",
			"Understand banks and digital money",
			"Stay safe with OTPs, PINs and scams",
		],
		modules: [
			"The Story of Money",
			"Where Money Comes From",
			"Needs and Wants",
			"Saving Smart",
			"Making a Simple Budget",
			"Smart Shopping",
			"Banks and How They Work",
			"Digital Money",
			"Staying Safe with Money",
			"Grow, Share and Plan",
		],
		lessons: [
			[
				"Welcome to the course",
				"Life before money",
				"Coins and notes",
				"Money today",
				"Check a real note",
				"Recap and pause-and-try",
			],
			[
				"Who pays at home?",
				"Jobs around us",
				"Salary, wages and profit",
				"Can kids earn?",
				"Pause-and-try: one-day stall",
				"Recap",
			],
			[
				"The shopping list",
				"Needs and wants",
				"It depends",
				"Choosing means giving up",
				"Pause-and-try: sort it",
				"Recap",
			],
			[
				"Waiting for the cycle",
				"Why we save",
				"Setting a savings goal",
				"Short-term and long-term goals",
				"Save first, spend later",
				"Pause-and-try: my goal chart",
				"Recap",
			],
			[
				"Where did my money go?",
				"What is a budget?",
				"Money in, money out",
				"The 50 : 30 : 20 rule",
				"When the plan doesn't work",
				"Pause-and-try: budget ₹1,000",
				"Recap",
			],
			[
				"Same biscuit, two prices",
				"Reading the label",
				"Which is better value?",
				"Offers and discounts",
				"Check the bill and the change",
				"Pause-and-try: supermarket challenge",
				"Recap",
			],
			[
				"Is money safe under the bed?",
				"What a bank does",
				"A family savings account",
				"Interest",
				"ATMs and debit cards",
				"Pause-and-try: deposit slip",
				"Recap",
			],
			[
				"Tea paid with a phone",
				"Cash and digital money",
				"How UPI and QR codes work",
				"Debit cards and credit cards",
				"Digital money is real money",
				"Pause-and-try: follow the money",
				"Recap",
			],
			[
				'"You\'ve won a prize!"',
				"PIN, OTP and passwords",
				"Common tricks",
				"Games and in-app purchases",
				"Borrowing and lending with friends",
				"Pause-and-try: safe or scam?",
				"Recap",
			],
			[
				"A mango seed",
				"How families grow money",
				"Sharing and giving",
				"My money plan",
				"Course recap",
				"Goodbye and certificate",
			],
		],
	},
	{
		id: COURSE_IDS[1],
		level: 2,
		grades: [7, 8, 9],
		gradeLabel: "Grade 7 to 9",
		color: "var(--l2)",
		on: "#fff",
		title: "Money Skills",
		blurb: "Inflation, budgeting, banking and the first steps into investing.",
		teacher: "Lakshmi Priya P",
		photo: "/mentors/lakshmi.jpg",
		portrait: "/mentors/lakshmi-full.jpg",
		cover: "/photos/l2.jpg",
		bio: "BBA LL.B. and Diploma in GST, with 2.5+ years of experience in education, marketing, sales and operations.",
		outcomes: [
			"Explain inflation and compounding",
			"Track money with a personal budget",
			"Know their rights as a consumer",
			"Understand credit, borrowing and investing risk",
		],
		modules: [
			"Money, Value and Inflation",
			"Needs, Wants and Smart Choices",
			"Earning, Careers and Upskilling",
			"Budgeting and Personal Accounting",
			"Saving and Goals",
			"Banking, Interest and Compounding",
			"Smart Spending and Consumer Rights",
			"Digital Money, Credit and Borrowing",
			"Investing Basics and Risk",
			"Protect and Plan",
		],
	},
	{
		id: COURSE_IDS[2],
		level: 3,
		grades: [10, 11, 12],
		gradeLabel: "Grade 10 to 12",
		color: "var(--l3)",
		on: "#fff",
		title: "Real-World Money",
		blurb: "Real rules, real documents and real numbers, before they turn 18.",
		teacher: "Malavika P S",
		photo: "/mentors/malavika.jpg",
		portrait: "/mentors/malavika-full.jpg",
		cover: "/photos/l3.jpg",
		bio: "MA in Rural Development and Governance (TISS), with 3+ years in education, learner engagement and programme coordination.",
		outcomes: [
			"Read a salary slip, taxes and net worth",
			"Use bank accounts and payments safely at 18",
			"Understand loans and credit scores",
			"Start with mutual funds, insurance and a 5-year plan",
		],
		modules: [
			"Money, the Economy and You",
			"Careers, Upskilling and Your First Salary",
			"Taxes: Where Your Money Goes",
			"Budgeting, Personal Accounting and Net Worth",
			"Banking at 18: Accounts, Payments and Safety",
			"Credit, Loans and Your Credit Score",
			"Investing I: Building Blocks",
			"Investing II: Markets, Mutual Funds and Money Behaviour",
			"Insurance and Protecting What You Build",
			"Business Basics and My 5-Year Plan",
		],
	},
];

export type Testimonial = {
	quote: string;
	name: string;
	detail: string;
	stars: number;
	photo: string;
};

// Real testimonials only, from finquo.ai and demo.finquo.ai (live 1-on-1 programme).
// The first one is shown large.
export const TESTIMONIALS: Testimonial[] = [
	{
		quote:
			"Finquo Junior is a great initiative, and I honestly couldn't find any negatives in the program.",
		name: "Parent of Nishan KP",
		detail: "Grade 10",
		stars: 5,
		photo: "/reviews/nishan.jpg",
	},
	{
		quote:
			"I've been attending Finquo Junior's financial literacy classes, and honestly, I've learned a lot of interesting stuff. We've covered the 50-30-20 rule, budgeting, expenses, income, and more that I can actually use day to day. I really enjoy the classes because they make money stuff simple and interesting.",
		name: "Aditi Satheesh",
		detail: "Grade 4",
		stars: 5,
		photo: "/reviews/aditi.jpg",
	},
	{
		quote:
			"I loved this program. They did a fantastic job of breaking down complex topics like budgeting, income, and expenses into simple, easy to understand lessons. The skills I learned really boosted my confidence in making smart financial decisions for the future",
		name: "Manha",
		detail: "Finquo Junior student",
		stars: 5,
		photo: "/reviews/manha.jpg",
	},
	{
		quote:
			"The online classes were very informative and engaging. The teacher explained each topic clearly and made the sessions interesting and easy to understand. I learned many new and useful things throughout the course. Overall, it was a wonderful and enriching learning experience.",
		name: "Insha Kadeeja",
		detail: "Finquo Junior student",
		stars: 5,
		photo: "/reviews/insha.jpg",
	},
	{
		quote:
			"Finquo junior brought interest in financial literacy for me. I learnt a lot about banking, budgeting, earning and spending. The mentors teach in a really friendly way. Before attending these classes I didn't know a lot of ways of spending and earning money. These sessions will always be useful for me in the future or even now. Now, when we take lessons in school about these topics I will know it because I took sessions of finquo junior.",
		name: "Zoha",
		detail: "Finquo Junior student",
		stars: 5,
		photo: "/reviews/zoha.jpg",
	},
];

export const VIDEO_TESTIMONIAL = {
	url: "https://www.youtube.com/watch?v=b65FP2Fyd9g",
	thumb: "/reviews/video-thumb.jpg",
	title: "A real family, after one session",
	text: "Hear what changed for them, in their own words, right after the class.",
};

export type ProductShot = {
	src: string;
	alt: string;
	caption: string;
	shape: "phone" | "wide";
	w: number;
	h: number;
	/** Shown on phones and tablets only. */
	smOnly?: boolean;
};

export const PRODUCT_SHOTS: ProductShot[] = [
	{
		src: "/screens/desktop/video.jpg",
		alt: "A video lesson playing: Coins and notes, with the instructor beside her slide and the Module 1 lesson list",
		caption: "A video lesson, with the module's lessons beside it",
		shape: "wide",
		w: 1280,
		h: 800,
	},
	{
		src: "/screens/mobile/course.jpg",
		alt: "Course home on a phone showing 10 modules, 66 videos and course progress",
		caption: "Course home",
		shape: "phone",
		w: 390,
		h: 844,
	},
	{
		src: "/screens/mobile/video.jpg",
		alt: "A video lesson playing on a phone",
		caption: "Video lesson",
		shape: "phone",
		w: 390,
		h: 844,
		smOnly: true,
	},
	{
		src: "/screens/mobile/quiz.jpg",
		alt: "A module quiz question on a phone",
		caption: "Module quiz",
		shape: "phone",
		w: 390,
		h: 844,
	},
	{
		src: "/screens/mobile/spark.jpg",
		alt: "Points, day streak and badges on a phone",
		caption: "Points, streaks and badges",
		shape: "phone",
		w: 390,
		h: 844,
	},
];

// Screenshots still needed from the team. Open the page with #slots to see them.
export const PHOTO_SLOTS = ["Parent report", "Certificate"];

export const INCLUDED = [
	{ icon: "i-book", text: "10 modules" },
	{ icon: "i-video", text: "3 to 4 hours of video (50+ lessons)" },
	{ icon: "i-quiz", text: "A quiz after every module" },
	{ icon: "i-report", text: "Parent report after each module" },
	{ icon: "i-cert", text: "Certificate of completion" },
	{ icon: "i-cal", text: "2 years of access" },
	{ icon: "i-users", text: "Brothers and sisters can share it" },
	{ icon: "i-device", text: "Phone, tablet or laptop" },
];

export const socials = {
	name: "Finquo Junior",
	description:
		"The skills school forgets to teach. Taught one child at a time.",
	company: "Finquo Versity",
	domain: process.env.DOMAIN_NAME,
	website: "https://finquo.ai",
	instagram: "https://instagram.com/finquo.jr",
	youtube: "https://youtube.com/@finquojr",
	github: "https://github.com/finquo",
	email: "info@finquo.ai",
};

export const STAFF_WHATSAPP_NUMBER = "918943227004";

export function waLink(message: string, number = WHATSAPP_NUMBER) {
	return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
