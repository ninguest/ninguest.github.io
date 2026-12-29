export type ProjectCategory = 'Personal' | 'University' | 'Internship';

export interface ExperienceItem {
	role: string;
	company: string;
	location: string;
	period: string;
	current?: boolean;
	summary: string;
	bullets: string[];
	tech: string[];
}

export interface EducationItem {
	degree: string;
	institution: string;
	period: string;
	honors: string;
	details: string;
}

export interface ProjectItem {
	title: string;
	subtitle: string;
	category: ProjectCategory;
	featured?: boolean;
	showOnResume?: boolean;
	period?: string;
	image: string;
	link: string;
	linkLabel?: string;
	secondaryLink?: string;
	secondaryLinkLabel?: string;
	description: string;
	resumeBullets?: string[];
	tech: string[];
}

export interface SkillGroup {
	title: string;
	items: string[];
}

/**
 * SINGLE SOURCE OF TRUTH
 * Edit this file to update BOTH your portfolio page and your printable resume (/resume).
 * After editing, run `npm run build` inside `portfolio-src/` to publish to `myportfolio/`.
 */
export const portfolio = {
	profile: {
		name: 'Tee Yu Cheng',
		shortName: 'yucheng',
		role: 'Software Engineer',
		headline: 'Building scalable full-stack platforms & GenAI automation.',
		typedRoles: [
			'Software Engineer',
			'Full-Stack Developer',
			'GenAI & Automation Builder',
			'Computing Science Graduate'
		],
		status: 'Software Engineer @ ST Engineering',
		location: 'Singapore',
		email: 'teeyucheng.sg@gmail.com',
		phone: '+65 81279748',
		website: 'https://ninguest.github.io/myportfolio',
		avatar: 'images/profile.jpg',
		formspreeAction: 'https://formspree.io/f/xwpkdvol',
		lastUpdated: 'Dec 2026',
		summary:
			'ASEAN Scholarship recipient and Computing Science graduate from the Singapore Institute of Technology & University of Glasgow. Software Engineer with expertise in Full-Stack Development (Svelte, NestJS, React, Python) and GenAI & Automation Systems. Proven track record in delivering scalable enterprise solutions ranging from real-time operational reporting platforms to GenAI desktop assistants.',
		aboutParagraphs: [
			'I am a Software Engineer and Computing Science graduate from the Singapore Institute of Technology & University of Glasgow, specializing in building robust, scalable full-stack software solutions.',
			'My work bridges software engineering, AI automation, and hardware—from developing distributed IoT architectures for precision agriculture to architecting GenAI-powered desktop assistants and enterprise operational reporting platforms.'
		],
		skillsQuote:
			'“一技在手，吃穿不愁。” (A skill in hand brings peace of mind). Technology evolves, but the fundamentals remain—I focus on strong core systems while continuously adapting to modern tools.',
		socials: {
			linkedin: 'https://www.linkedin.com/in/teeyucheng/',
			github: 'https://github.com/ninguest',
			whatsapp: 'https://wa.me/message/BQAK2FEQ6LJ3K1',
			telegram: 'https://t.me/NineGuest'
		}
	},

	highlights: [
		{ label: 'Current Role', value: 'Software Engineer', sub: 'ST Engineering, Singapore' },
		{ label: 'Education', value: 'BSc. (Hons) CS', sub: 'SIT & Univ. of Glasgow • GPA 3.89/5' },
		{ label: 'Award', value: 'ASEAN Scholar', sub: 'Full Undergraduate Scholarship' },
		{ label: 'Core Focus', value: 'Full-Stack & GenAI', sub: 'Svelte • NestJS • Python • RAG' }
	],

	skills: [
		{
			title: 'Programming Languages',
			items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C/C++', 'Kotlin', 'HTML/CSS']
		},
		{
			title: 'Frameworks & Libraries',
			items: [
				'Svelte',
				'NestJS',
				'React',
				'React Native',
				'Electron.js',
				'Next.js',
				'Node.js',
				'Express',
				'Flask',
				'Django',
				'Spring Boot'
			]
		},
		{
			title: 'GenAI & Automation',
			items: [
				'LLM Orchestration',
				'RAG (LanceDB)',
				'Playwright RPA',
				'OpenAI',
				'Gemini',
				'OpenRouter'
			]
		},
		{
			title: 'Databases & Infrastructure',
			items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Docker', 'Git/GitHub', 'REST APIs', 'Linux']
		},
		{
			title: 'Hardware & IoT',
			items: ['Raspberry Pi', 'ESP32', 'Arduino', 'MQTT', 'Embedded Systems']
		},
		{
			title: 'Languages',
			items: ['English', 'Chinese (Mandarin)', 'Malay']
		}
	] satisfies SkillGroup[],

	experience: [
		{
			role: 'Software Engineer',
			company: 'ST Engineering',
			location: 'Singapore',
			period: 'Jun 2026 – Present',
			current: true,
			summary:
				'Building and maintaining an enterprise full-stack operational reporting platform, modernizing data management and incident workflows.',
			bullets: [
				'Collaborated in an engineering team to build and maintain an enterprise full-stack operational reporting platform, modernizing data management and incident workflow processes.',
				'Developed responsive, high-performance user interfaces and interactive real-time dashboards using Svelte and TypeScript.',
				'Designed and implemented modular RESTful APIs and backend services with NestJS (Node.js) to support data ingestion, reporting workflows, and secure database operations.'
			],
			tech: ['Svelte', 'TypeScript', 'NestJS', 'Node.js', 'REST APIs']
		},
		{
			role: 'Software Engineer Intern',
			company: 'MXHL PTE. LTD (uParcel)',
			location: 'Singapore',
			period: 'Sep 2025 – Apr 2026',
			summary:
				'Upgraded and stabilized the core Python logistics web platform and built a digital invoicing module replacing manual paper workflows.',
			bullets: [
				'Performed critical system upgrades and resolved dependency compatibility issues within the core Python-based web application to improve security, stability, and performance for logistics operations.',
				'Proactively identified and resolved system bugs to maintain core system stability, preventing operational downtime during high-traffic logistics cycles.',
				'Architected and implemented a digital invoicing module within the core Python-based web application to transition the financial workflow from manual paper-based processes to an automated digital format.'
			],
			tech: ['Python', 'Web Platform', 'System Upgrades', 'Automation']
		},
		{
			role: 'Software Programming Intern',
			company: 'Frontier Force Technology Pte Ltd',
			location: 'Singapore',
			period: 'Apr 2021 – Jul 2021',
			summary:
				'Built cross-platform desktop and mobile Android applications translating functional requirements into deployable releases.',
			bullets: [
				'Developed a desktop application using Electron.js and built a mobile Android application using the React Native framework, translating functional requirements into deployable features and contributing to stable software launches.'
			],
			tech: ['Electron.js', 'React Native', 'JavaScript']
		},
		{
			role: 'IT Support & Helpdesk Intern',
			company: 'Engineering Good',
			location: 'Singapore',
			period: 'Sep 2020 – Mar 2021',
			summary:
				'Managed hardware refurbishment workflows for donated devices and built a custom PC tool to automate diagnostics and labeling.',
			bullets: [
				'Maintained a high standard of quality for donated devices and managed hardware setup, OS installations, and system configuration while providing technical troubleshooting support to beneficiaries.',
				'Improved refurbishment efficiency by developing a custom PC application to automate laptop repair workflows and streamline the labeling process.'
			],
			tech: ['Electron.js', 'Node.js', 'IT Operations']
		}
	] satisfies ExperienceItem[],

	education: [
		{
			degree: 'BSc. (Hons) Computing Science',
			institution: 'Singapore Institute of Technology & University of Glasgow (Joint Programme)',
			period: 'Aug 2023 – May 2026',
			honors: 'GPA: 3.89/5.00 • ASEAN Scholarship',
			details:
				'Joint Honours degree in Computing Science covering software engineering, distributed cloud systems, AI/ML, and embedded/IoT architectures.'
		},
		{
			degree: 'Diploma in Electronics and Computer Engineering',
			institution: 'Ngee Ann Polytechnic, Singapore',
			period: 'Apr 2018 – Apr 2021',
			honors: "Graduated with Merit • GPA: 3.65/4.00 • Director's List",
			details:
				'Specialized in Network Systems & Security. Awarded Director’s List (AY 2019/2020) for academic excellence.'
		}
	] satisfies EducationItem[],

	projects: [
		{
			title: 'ClipBat',
			subtitle: 'Personal Project — All-in-One Windows Utility & Desktop Mascot',
			category: 'Personal',
			period: 'Dec 2026',
			featured: true,
			image: 'https://i.ibb.co/27xRNghS/Square310x310-Logo.png',
			link: 'https://yecheng.qzz.io/project-detail.html?id=clipbat',
			linkLabel: 'Project Details',
			secondaryLink: 'https://apps.microsoft.com/store/detail/9NK9L23L7CSJ?cid=DevShareMCLPCS',
			secondaryLinkLabel: 'Microsoft Store',
			description:
				'All-in-one local Windows clipboard manager, auto-detect media downloader, desktop mascot, and offline Moonshine voice typing suite built with Tauri v2, Rust, and Svelte 5.',
			tech: ['Tauri v2', 'Rust', 'Svelte 5', 'Windows']
		},
		{
			title: 'Discora',
			subtitle: 'Personal Project — Self-Hosted Discord Music Bot & Audio Manager',
			category: 'Personal',
			period: 'Dec 2026',
			image: 'https://i.ibb.co/DHdwnQDG/icon.png',
			link: 'https://yecheng.qzz.io/project-detail.html?id=discora',
			linkLabel: 'Project Details',
			secondaryLink: 'https://apps.microsoft.com/detail/9NJ6VVWVT9DL',
			secondaryLinkLabel: 'Microsoft Store',
			description:
				'Lightweight, self-hosted local Discord music bot and desktop audio manager for Windows with encrypted token storage and local/stream playback.',
			tech: ['Tauri v2', 'Rust', 'Svelte 5', 'Discord', 'FFmpeg']
		},
		{
			title: 'GitLab Pipeliner',
			subtitle: 'Personal Project — Real-Time GitLab CI/CD Desktop Monitor',
			category: 'Personal',
			featured: true,
			period: 'Oct 2026',
			image: 'https://i.ibb.co/wZcn79nK/gitlab-pipeline.png',
			link: 'https://yecheng.qzz.io/project-detail.html?id=gitlab-pipeliner',
			linkLabel: 'Project Details',
			secondaryLink: 'https://apps.microsoft.com/detail/9ph4r1gtd6jq',
			secondaryLinkLabel: 'Microsoft Store',
			description:
				'Native Windows desktop workspace for monitoring GitLab CI/CD pipelines, streaming ANSI-highlighted job logs in real time, and triggering runs with native notifications.',
			tech: ['Tauri v2', 'Svelte 5', 'GitLab CI', 'Windows']
		},
		{
			title: 'MirrorAnd',
			subtitle: 'Personal Project — Android Screen Mirroring & Scrcpy GUI',
			category: 'Personal',
			featured: true,
			period: 'Aug 2026',
			image:
				'https://store-images.s-microsoft.com/image/apps.56158.13967346191015909.6ff85fdc-cc0a-4210-bd64-c2f12eb6cdce.0bfdf337-9e12-4128-8623-61f25c383cbb',
			link: 'https://yecheng.qzz.io/project-detail.html?id=mirrorand',
			linkLabel: 'Project Details',
			secondaryLink: 'https://apps.microsoft.com/detail/9n1xv6ckbphd',
			secondaryLinkLabel: 'Microsoft Store',
			description:
				'Modern, ultra-low latency Android screen mirroring and ADB device management GUI for Windows powered by Scrcpy.',
			tech: ['Scrcpy', 'ADB', 'Android', 'Windows']
		},
		{
			title: 'SmartAdmin: GenAI Delivery Service Assistant',
			subtitle: 'Industry Capstone Project — MXHL PTE. LTD (uParcel)',
			category: 'Internship',
			featured: false,
			showOnResume: true,
			period: 'Sep 2025 – Apr 2026',
			image: 'images/uparcelai.png',
			link: 'https://uparcelchengz.github.io/smartadmin/app/',
			linkLabel: 'Intro Page',
			description:
				'Full-stack GenAI desktop assistant combining RAG (LanceDB) and Playwright RPA with Human-in-the-Loop safeguards to automate unstructured logistics support tickets.',
			resumeBullets: [
				'Developed a full-stack GenAI assistant to solve the bottleneck of manual unstructured customer support requests within high-volume logistics operations.',
				'Architected a GenAI-powered desktop application using Electron.js, integrating a Retrieval-Augmented Generation (RAG) system via LanceDB for enhanced contextual understanding into the core LLM engine.',
				'Engineered a Playwright-driven Robotic Process Automation (RPA) framework to execute browser-based workflows, implementing Human-in-the-Loop (HITL) safeguards, real-time monitoring, and comprehensive audit trails.',
				'Successfully automated support task processing with a focus on AI safety and reliability, establishing a robust, auditable deployment system that significantly improved operational efficiency and reduced human error in live logistics environments.'
			],
			tech: ['Electron.js', 'RAG / LanceDB', 'Playwright RPA', 'LLM']
		},
		{
			title: 'Smart Agricultural System',
			subtitle: 'University Project — Low-Cost IoT Farming Automation',
			category: 'University',
			featured: false,
			showOnResume: true,
			period: 'Apr 2025',
			image: 'images/smartagri.jpg',
			link: 'https://youtu.be/CbVCd1aVSm4',
			linkLabel: 'Watch Demo',
			description:
				'Distributed IoT system powered by Raspberry Pi 4 & Pico microcontrollers interfacing 7+ sensors and actuators over MQTT/Bluetooth with a real-time web dashboard.',
			resumeBullets: [
				'Developed a low-cost, automated environmental monitoring and crop management system to optimize resource usage and improve yield for small-scale agriculture.',
				'Engineered a distributed IoT architecture using a Raspberry Pi 4 as central Node.js server and multiple Raspberry Pi Pico microcontrollers to interface 7+ specialized sensors (spectrometer, soil moisture, air quality) and actuators (PWM fans, RGB LED lighting, water pumps).',
				'Implemented a robust communication layer using Bluetooth & MQTT protocols and REST APIs, while building a real-time web dashboard for remote monitoring and rule-based conditional automation.',
				'Created a modular, secure, and production-ready precision agriculture system that reduced manual labor through automated scheduling and data-driven irrigation, demonstrating the ability to bridge embedded systems with web-scale software.'
			],
			tech: ['Raspberry Pi', 'MQTT', 'Node.js', 'IoT']
		},
		{
			title: 'EGAPPBox: Refurbishment & Asset Tracker',
			subtitle: 'Diploma Internship Project — Engineering Good Ltd',
			category: 'Internship',
			showOnResume: true,
			period: 'Dec 2020 – Mar 2021',
			image: 'images/EGAPPBOX.png',
			link: 'https://ninguest.github.io/EGAPPBoxV2/documentation/index.html',
			linkLabel: 'Documentation',
			description:
				'Cross-platform Electron.js tool for the "Computer Against Covid" initiative automating OS diagnostics, MongoDB/Google Sheets syncing, and audit PDFs.',
			resumeBullets: [
				'Developed a cross-platform desktop application using Electron.js and Node.js for the "Computer Against Covid" program, automatically detecting the host OS (macOS/Windows) to calibrate hardware diagnostics and form generation.',
				'Engineered a cloud-native backend integration that offloads hardware metadata (model/serial numbers) directly to MongoDB and Google Sheets, enabling real-time remote tracking and automated PDF generation for audit compliance.',
				'Significantly reduced manual data entry and improved asset transparency, standardizing the refurbishment lifecycle so the Tech Team could track laptop locations and technical status remotely in real time.'
			],
			tech: ['Electron.js', 'Node.js', 'MongoDB', 'Google Sheets']
		},
		{
			title: 'Lichen',
			subtitle: 'Personal Project — Media Upload Utility',
			category: 'Personal',
			image: 'https://github.com/9guest/Lichen/blob/main/build/icon.png?raw=true',
			link: 'https://github.com/9guest/Lichen',
			linkLabel: 'GitHub',
			description: 'A lightweight desktop utility to quickly upload and share media files online.',
			tech: ['Electron.js', 'Node.js']
		},
		{
			title: 'Media Splitter',
			subtitle: 'Personal Project — Video & Audio Utility',
			category: 'Personal',
			image: 'https://github.com/9guest/MediaSplitter/blob/main/assets/mediaSplitter.png?raw=true',
			link: 'https://github.com/9guest/MediaSplitter',
			linkLabel: 'GitHub',
			description:
				'Cross-platform desktop app that splits large video and audio files into smaller chunks based on target file size.',
			tech: ['Electron.js', 'FFmpeg', 'Desktop']
		},
		{
			title: 'Renamiq',
			subtitle: 'Personal Project — Bulk File Renamer',
			category: 'Personal',
			image: 'https://github.com/9guest/renamiq/blob/main/assets/renamiq.png?raw=true',
			link: 'https://github.com/9guest/renamiq',
			linkLabel: 'GitHub',
			description:
				'Desktop utility for bulk renaming files using custom naming patterns and live previews.',
			tech: ['Electron.js', 'Desktop']
		},
		{
			title: 'ElecflowTemplate',
			subtitle: 'Personal Project — Open-Source Boilerplate',
			category: 'Personal',
			image: 'https://github.com/9guest/ElecflowTemplate/blob/main/build/icon.png?raw=true',
			link: 'https://github.com/9guest/ElecflowTemplate',
			linkLabel: 'GitHub',
			description:
				'Quick-start Electron template for building cross-platform desktop applications with JavaScript.',
			tech: ['Electron.js', 'JavaScript']
		},
		{
			title: 'Navigating Nature',
			subtitle: 'Glasgow Overseas Immersion Programme (OIP) 2025',
			category: 'University',
			image: 'https://ninguest.github.io/navigating-nature/main/img/hero.jpg',
			link: 'https://ninguest.github.io/navigating-nature/main/',
			linkLabel: 'Live Site',
			description:
				'Accessible outdoor tour web platform built during the 2025 Glasgow OIP to help visitors explore nature trails inclusively.',
			tech: ['Web', 'Accessibility', 'OIP']
		},
		{
			title: 'Real-Time Misinformation Detection',
			subtitle: 'Cloud & Distributed Computing Project',
			category: 'University',
			image: 'images/cloudProject.png',
			link: 'https://youtu.be/JBZSR6jH9ps?si=7GaXDRGlABSnybKl',
			linkLabel: 'Watch Demo',
			description:
				'Scalable AI-driven cloud pipeline for real-time misinformation detection across social network streams.',
			tech: ['Cloud', 'AI / ML', 'Distributed Systems']
		},
		{
			title: 'Community Fridges: Fridge Link',
			subtitle: 'Social Innovation Project',
			category: 'University',
			image: 'images/usilogo.jpg',
			link: 'https://youtu.be/JINL-qqyXKw',
			linkLabel: 'Watch Demo',
			description:
				'Community-focused digital solution connecting volunteers and residents with local community fridges to reduce food waste.',
			tech: ['Web', 'Social Innovation']
		},
		{
			title: 'Terrorism Index Analysis',
			subtitle: 'Information Visualization Project',
			category: 'University',
			image: 'images/gti.jpg',
			link: 'https://ninguest.github.io/CSC3107_TerrorismIndex_Visualization_Project/',
			linkLabel: 'Live Viz',
			description:
				'Interactive data visualization dashboard exploring global terrorism index trends and regional patterns.',
			tech: ['Data Viz', 'JavaScript', 'D3 / Charts']
		},
		{
			title: 'SmokersILT',
			subtitle: 'Mobile Application Development Project',
			category: 'University',
			image: 'images/smokersILT.jpg',
			link: 'https://youtu.be/vezZrnCG_J0',
			linkLabel: 'Watch Demo',
			description:
				'Mobile app designed to support users in tracking habits and quitting smoking with progress milestones.',
			tech: ['Android', 'Kotlin', 'Mobile']
		},
		{
			title: 'Gift Shop Management',
			subtitle: 'Database Systems Project',
			category: 'University',
			image: 'images/giftshop.png',
			link: 'https://youtu.be/W9S7RU7QDkY',
			linkLabel: 'Watch Demo',
			description:
				'Relational database-backed inventory, order, and customer management system for retail operations.',
			tech: ['SQL', 'Database', 'Web']
		},
		{
			title: 'Smart Windows',
			subtitle: 'Computer Network Project',
			category: 'University',
			image: 'images/smartwindow.jpg',
			link: 'https://youtu.be/HhG91BIoyHg',
			linkLabel: 'Watch Demo',
			description:
				'IoT-enabled automated window control prototype responding to environmental sensors over a local network.',
			tech: ['IoT', 'Networking', 'Embedded']
		},
		{
			title: 'C Game Development',
			subtitle: 'Programming Fundamentals — Tic-Tac-Toe',
			category: 'University',
			image: 'images/tictactoe.png',
			link: 'https://youtu.be/1C9BIZgA46k',
			linkLabel: 'Watch Demo',
			description:
				'Interactive Tic-Tac-Toe game implemented in C with AI opponent logic and structured game loop.',
			tech: ['C', 'Algorithms']
		}
	] satisfies ProjectItem[]
};
