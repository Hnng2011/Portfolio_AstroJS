export interface CaseStudy {
	challenge: string;
	approach: string[];
	outcome: string;
	metrics: { label: string; value: string }[];
}

// A handwritten note on a case's preview. Positions are percentages of the preview frame:
// `at` is the centre of the note, the arrow runs from `from` to `to` (both optional).
export interface Note {
	text: string;
	at: [number, number];
	from?: [number, number];
	to?: [number, number];
}

export interface Project {
	index: string;
	title: string;
	type: string;
	year: string;
	summary: string;
	tags: string[];
	url?: string;
	image?: string;
	video?: string;
	notes?: Note[];
	diagram?: boolean;
	status?: string;
	caseStudy: CaseStudy;
}

export const profile = {
	name: 'Phi Hung',
	role: 'Creative Frontend Engineer',
	focus: 'Product UI for Dashboards & DApps',
	location: 'Vietnam',
	stack: 'React / Next.js / TypeScript',
	tagline:
		'Frontend engineer shipping production UI for dashboards, research platforms, and Web3 products. Three years in, focused on reusable components, responsive layouts, and flows that hold up under real data.',
	education: 'Bachelor of Information Technology, Ho Chi Minh University of Science',
	language: 'English working proficiency',
};

export const projects: Project[] = [
	{
		index: '01',
		title: 'UBIW Studio',
		type: 'Frontend Engineer / Team site',
		year: 'Launched Sep 2026',
		summary:
			'The site of UBIW Studio, a product team of seven friends from HCMUS. I built it end to end: a Next.js site with an interactive WebGL room where each member is introduced through their desk, machines and photos.',
		tags: ['Next.js', 'WebGL'],
		url: 'https://ubiw.space/',
		image: '/work/ubiw-studio.webp',
		video: '/work/ubiw-studio.mp4',
		notes: [
			{ text: 'a live WebGL room, 60 fps', at: [17, 9], from: [22, 14], to: [27, 34] },
			{ text: 'hotspots fly the camera in', at: [76, 91], from: [70, 86], to: [62, 54] },
		],
		status: 'Live Project',
		caseStudy: {
			challenge:
				'Introduce a seven-person product team through its work rather than a sales pitch, and keep it smooth on desktop and phones.',
			approach: [
				'Built a statically exported Next.js 16 site on Cloudflare with share images generated at build time',
				'Wrote an interactive WebGL room in which desks, machines and photos introduce each member',
				'Animated only transform and opacity, with Lenis scrolling and loops paused off-screen, to hold 60 fps',
			],
			outcome:
				'Live at ubiw.space, scoring 100 for accessibility and 100 for best practices in Lighthouse, with zero layout shift (Oct 2026).',
			metrics: [
				{ label: 'Stack', value: 'Next.js 16 + WebGL' },
				{ label: 'Hosting', value: 'Cloudflare' },
				{ label: 'Link', value: 'ubiw.space' },
			],
		},
	},
	{
		index: '02',
		title: 'Mẫu Ơi',
		type: 'Frontend Engineer / UBIW Studio',
		year: 'Launched Nov 2026',
		summary:
			'A job board for models in Vietnam that gathers casting calls from social media into one search, built for phones. I led the frontend: the redesign, job cards with a model drawn for each post, the area map, and the SEO that brings visitors in.',
		tags: ['Astro', 'Cloudflare Workers'],
		url: 'https://mauoi.vn/',
		image: '/work/mauoi.webp',
		video: '/work/mauoi.mp4',
		notes: [{ text: 'a model dressed for each job', at: [76, 91], from: [70, 86], to: [62, 74] }],
		status: 'Live Project',
		caseStudy: {
			challenge:
				'Casting calls for make-up, hair and nail models are buried in busy social media groups. Young models on their phones need to find a shoot near them today and see the pay at a glance.',
			approach: [
				"Rebuilt the site on Astro and Cloudflare Workers, loading jobs from the team's Go backend on each request, with every filter in a clean URL",
				'Designed job cards around the work itself, each with an illustrated model dressed layer by layer for that post, plus a map of where the jobs are',
				'Made it findable: indexed landing pages per service and area, split sitemaps, JSON-LD, IndexNow and a Q&A built on real pay numbers',
			],
			outcome:
				'Live at mauoi.vn with nearly 30,000 posts gathered (Nov 2026). Subsetting the fonts lifted the mobile Lighthouse performance score from 88 to 98.',
			metrics: [
				{ label: 'Stack', value: 'Astro + Workers' },
				{ label: 'Team', value: 'UBIW Studio' },
				{ label: 'Link', value: 'mauoi.vn' },
			],
		},
	},
	{
		index: '03',
		title: 'Offer Module',
		type: 'Full-stack Developer / TGM Research',
		year: 'Jul 2025 - Present',
		summary:
			'An internal operations module and an external client portal for a market research company. I build pricing modules and multi-role features, refactor legacy code, and guard every release with unit and end-to-end tests.',
		tags: ['React', 'Turborepo', 'Playwright'],
		status: 'Live Project',
		diagram: true,
		notes: [
			{ text: 'React Hook Form + Zod', at: [58, 5], from: [52, 9], to: [44, 33] },
			{ text: 'pricing: CPI / PPQ / SP', at: [16, 90], from: [24, 86], to: [36, 77] },
		],
		caseStudy: {
			challenge:
				'Legacy pricing screens re-rendered heavy market data in loops, form rules were fragile, and clients needed a portal of their own next to the internal tool.',
			approach: [
				'Built pricing modules and dynamic multi-value forms on React Hook Form + Zod, so business rules are enforced by typed schemas',
				'Moved Redux data setup out of the UI layer and cached derived data with useRef and useMemo, which ended the render loops',
				'Built the client portal from scratch with Vite, Tailwind and shadcn/ui inside the Turborepo monorepo, kept current by polling with TanStack Query',
			],
			outcome:
				'Every pull request now runs lint, type-check, unit tests with coverage gates, the build and Playwright end-to-end tests in parallel on Bitbucket, with a weekly full end-to-end run and dependency audit.',
			metrics: [
				{ label: 'Commits', value: '400+, AI-assisted' },
				{ label: 'Tests', value: 'Vitest + Playwright' },
				{ label: 'Repo', value: 'Turborepo' },
			],
		},
	},
	{
		index: '04',
		title: 'Formo',
		type: 'Full-stack Developer / Web3 analytics',
		year: 'Feb 2025 - Jun 2025',
		summary:
			'A Web3 platform for token-gated forms and surveys with real-time analytics dashboards. I built the product on Next.js and Supabase, its event pipelines, a shared Radix + Tailwind component system, payments and token gating.',
		tags: ['Next.js', 'Supabase', 'Tinybird'],
		url: 'https://formo.so/',
		image: '/work/formo.webp',
		notes: [{ text: 'formo.so as it looks today', at: [74, 93] }],
		caseStudy: {
			challenge:
				'One product had to serve both ordinary forms and token-gated Web3 campaigns, with analytics that update as events arrive.',
			approach: [
				'Built Tinybird pipelines that ingest and filter events from the Formo SDK, and pushed live dashboard updates through Supabase Realtime',
				'Designed one Radix UI + Tailwind component system used across every product surface',
				'Wrote a Supabase Edge Function for Paddle payment webhooks, and token gating with the Moralis and Helius APIs',
			],
			outcome:
				'Events flow from the SDK through Tinybird into dashboards that update live, while payments and wallet-based gates run inside the same Supabase backend.',
			metrics: [
				{ label: 'Role', value: 'Full-stack' },
				{ label: 'Data', value: 'Tinybird + Supabase' },
				{ label: 'Link', value: 'formo.so' },
			],
		},
	},
	{
		index: '05',
		title: 'NYMUSICKR',
		type: 'Frontend Engineer / Burning Bros',
		year: 'Aug 2024 - Feb 2025',
		summary:
			'A high-traffic web app for selling albums, running fan clubs and organising events. I built server-rendered Remix UI, localization for each market, production hotfixes, and the move off the legacy codebase.',
		tags: ['Remix', 'SSR'],
		url: 'https://nymusickr.com/',
		image: '/work/nymusickr.webp',
		notes: [
			{ text: 'localized for each market', at: [66, 22], from: [76, 18], to: [85, 9] },
			{ text: 'server-rendered with Remix', at: [26, 66] },
		],
		caseStudy: {
			challenge:
				'A music store had to load fast and rank well in search while it was translated for new markets and moved off a legacy codebase.',
			approach: [
				'Rendered album, fan-club and event pages on the server with Remix',
				'Built accessible UI on Headless UI primitives and added localization for each market release',
				'Migrated legacy screens to React + TypeScript and shipped production hotfixes on a Jira and Slack cadence',
			],
			outcome:
				'Pages arrive server-rendered for fast first loads and search visibility, translated per market, on a React + TypeScript codebase in place of the legacy one.',
			metrics: [
				{ label: 'Stack', value: 'Remix SSR' },
				{ label: 'Team', value: 'Burning Bros' },
				{ label: 'Link', value: 'nymusickr.com' },
			],
		},
	},
	{
		index: '06',
		title: 'Tell the Wind',
		type: 'Frontend Engineer / UBIW Studio',
		year: 'Launched Nov 2026',
		summary:
			'Gửi Gió, an anonymous letter app by UBIW Studio: a 3D hill of dandelions where every flower is a letter sent without a name. I built the Three.js scene, the Blender assets baked into sprites, and the quality tiers that keep it smooth on phones.',
		tags: ['Three.js', 'Blender'],
		url: 'https://tellthe.win/',
		image: '/work/tell-the-wind.webp',
		video: '/work/tell-the-wind.mp4',
		notes: [
			{ text: 'the pouch: a Blender render', at: [18, 60], from: [22, 66], to: [29, 76] },
			{ text: 'every flower is an unsigned letter', at: [68, 88], from: [75, 82], to: [78, 69] },
		],
		status: 'Live Project',
		caseStudy: {
			challenge:
				'Give people a place to send what they never said, with no name attached, and make opening a letter feel like blowing on a dandelion rather than clicking a link, on phones as much as laptops.',
			approach: [
				'Built a Three.js dandelion hill in plain JavaScript on Vite: each flower is a letter, and blowing it open plays 30 seconds of the song its sender picked',
				'Modelled the dandelions, the pouch and the clouds in Blender and baked them into WebP sprites, so the 3D detail costs no extra GPU',
				'Picked a quality tier from the device on arrival, then shed load step by step whenever the frame rate held below about 54 fps',
			],
			outcome:
				'Live at tellthe.win in five languages on Cloudflare Workers, with Playwright runs in Chromium and WebKit at phone and desktop sizes.',
			metrics: [
				{ label: 'Stack', value: 'Three.js + Vite' },
				{ label: 'Hosting', value: 'Cloudflare Workers' },
				{ label: 'Link', value: 'tellthe.win' },
			],
		},
	},
];

export interface ArchiveProject {
	title: string;
	type: string;
	year: string;
	summary: string;
	tags: string[];
}

// Earlier and side work: listed for the record, kept off the main solar system.
export const archive: ArchiveProject[] = [
	{
		title: 'Jigger Mixology',
		type: 'F&B consulting website',
		year: 'Independent project',
		summary:
			'The website of an F&B consulting business. I structured the offer, built the responsive Astro site, and shaped the catalogue and project pages so consulting, training and cafe setup each read at a glance.',
		tags: ['Astro', 'Responsive UI'],
	},
	{
		title: 'Ubiw',
		type: 'Frontend Engineer / Web3 DApp',
		year: 'Jan 2024 - Jul 2024',
		summary:
			'A content-sharing DApp meant to feel like a Web2 app. I prototyped account abstraction and social login with Particle, ZK Email verification, Matrix messaging and embedded wallets.',
		tags: ['Particle', 'Matrix', 'Account abstraction'],
	},
	{
		title: 'Boxx Circle',
		type: 'Frontend Engineer / Private product',
		year: 'Sep 2023 - Feb 2024',
		summary:
			'A recycling-box service with a buyer app, restaurant workflows and admin tooling. I built shared React + MUI components, shipped Capacitor mobile builds and kept Storybook current.',
		tags: ['React', 'MUI', 'Storybook'],
	},
	{
		title: 'Splitting Me',
		type: 'Frontend Engineer / Outsource',
		year: 'Aug 2023 - Sep 2023',
		summary:
			'A one-month outsource job turning React templates into an NFT, token and real-estate marketplace, with Wagmi wallet login, IPFS uploads and NFT minting.',
		tags: ['React', 'Wagmi', 'IPFS'],
	},
];

export const experiences = [
	{
		role: 'Full-Stack Developer (Frontend focus)',
		company: 'TGM Research',
		period: 'Jul 2025 - Present',
		detail:
			'Refactor legacy modules, ship product features, resolve production issues, and optimize rendering paths for research operations tooling.',
	},
	{
		role: 'Frontend Engineer',
		company: 'Ubiwdotspace - Outsource team',
		period: 'Apr 2024 - Present',
		detail:
			'Run outsource projects end to end: requirement breakdown, UI direction, implementation, flow testing, deployment, and release support.',
	},
	{
		role: 'Full-Stack Developer (Frontend focus)',
		company: 'Formo',
		period: 'Feb 2025 - Jun 2025',
		detail:
			'Build full-stack features for a Web3 analytics platform — reusable UI, Supabase schemas, real-time pipelines, payments, and access control.',
	},
	{
		role: 'Frontend Engineer',
		company: 'Burning Bros',
		period: 'Aug 2024 - Feb 2025',
		detail:
			'Implement localization, responsive UI, and production fixes; support legacy migration alongside UX/UI and product teams.',
	},
	{
		role: 'Frontend Engineer (Freelance)',
		company: 'AZ Solution',
		period: 'Sep 2023 - Feb 2024',
		detail:
			'Create reusable React components, improve responsive UI, support localization, join code reviews, and handle testing and deployment.',
	},
];

export const skills = {
	primary: ['React', 'TypeScript'],
	secondary: ['Web3', 'Next.js Apps', 'Tailwind CSS', 'Forms + Zod', 'Supabase'],
	tertiary: ['MUI + Radix', 'Zustand', 'Redux', 'Playwright', 'Wagmi', 'Vitest'],
	statement: 'Reusable Interfaces',
	marquee: 'React / Next.js / TypeScript / TailwindCSS / Zod / GSAP / Supabase / Web3 / Testing /',
};

export const contactLinks = [
	{ label: 'GitHub', url: 'https://github.com/Hnng2011' },
	{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/lu-h%C3%B9ng-081320214' },
	{ label: 'Email', url: 'mailto:luphihung111@gmail.com' },
];

// What he does off duty, set out in his room in the moon base past the work: the owner's own list
// (2026-10-23). `line` is what he says about it when you click it.
export const hobbies = [
	{ id: 'travel', title: 'Travel', note: 'Going somewhere new', line: 'I love travelling: new places, new food, new people.' },
	{ id: 'beach', title: 'The beach', note: 'Days by the sea', line: 'The beach is where I recharge. Sun, sea, sand.' },
	{ id: 'gaming', title: 'Gaming', note: 'League of Legends and Valorant', line: 'After work I play League of Legends and Valorant.' },
	{ id: 'gear', title: 'Desk gear', note: 'Mechanical keyboards, mice and mousepads', line: "I'm into desk gear: mechanical keyboards, mice and mousepads." },
	{ id: 'code', title: 'Creative coding', note: 'Code that draws', line: 'I love creative coding, the kind of code that drew this site.' },
] as const;

export type HobbyId = (typeof hobbies)[number]['id'];
