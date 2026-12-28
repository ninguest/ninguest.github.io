<script lang="ts">
	import { base } from '$app/paths';
	import { portfolio } from '../data/portfolio';
	import { ArrowRight, FileText, Github, Linkedin, Mail, MapPin, Send } from 'lucide-svelte';
	import { onMount } from 'svelte';

	let roleIndex = $state(0);

	onMount(() => {
		const timer = setInterval(() => {
			roleIndex = (roleIndex + 1) % portfolio.profile.typedRoles.length;
		}, 2800);
		return () => clearInterval(timer);
	});
</script>

<section id="top" class="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
	<!-- Subtle ambient background -->
	<div class="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70"></div>
	<div
		class="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-violet-500/20 blur-3xl dark:from-cyan-500/15 dark:via-indigo-500/15 dark:to-violet-500/15"
	></div>

	<div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="grid items-center gap-12 lg:grid-cols-12">
			<!-- Left copy -->
			<div class="lg:col-span-7">
				<div
					class="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300"
				>
					<span class="relative flex h-2 w-2">
						<span
							class="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"
						></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
					</span>
					<span>{portfolio.profile.status}</span>
				</div>

				<h1
					class="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
				>
					Hi, I'm
					<span
						class="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent"
					>
						{portfolio.profile.name}
					</span>
				</h1>

				<p class="mt-4 font-mono text-base font-medium text-slate-600 sm:text-lg dark:text-slate-300">
					<span class="text-cyan-600 dark:text-cyan-400">&gt;</span>
					{portfolio.profile.typedRoles[roleIndex]}
				</p>

				<p class="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
					{portfolio.profile.headline} Based in
					<span class="font-medium text-slate-800 dark:text-slate-200">{portfolio.profile.location}</span>,
					crafting modern web apps with <span class="font-medium text-slate-800 dark:text-slate-200">Svelte</span>,
					<span class="font-medium text-slate-800 dark:text-slate-200">NestJS</span>,
					<span class="font-medium text-slate-800 dark:text-slate-200">Python</span>, and
					<span class="font-medium text-slate-800 dark:text-slate-200">GenAI</span>.
				</p>

				<!-- CTAs -->
				<div class="mt-8 flex flex-wrap items-center gap-3">
					<a
						href="#projects"
						class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/35"
					>
						Explore Projects
						<ArrowRight class="h-4 w-4" />
					</a>

					<a
						href="{base}/resume"
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-slate-600"
					>
						<FileText class="h-4 w-4 text-cyan-500" />
						Printable Resume
					</a>
				</div>

				<!-- Socials -->
				<div class="mt-8 flex flex-wrap items-center gap-2.5">
					<a
						href={portfolio.profile.socials.github}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-cyan-400"
					>
						<Github class="h-4 w-4" />
						GitHub
					</a>
					<a
						href={portfolio.profile.socials.linkedin}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn"
						class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-cyan-400"
					>
						<Linkedin class="h-4 w-4" />
						LinkedIn
					</a>
					<a
						href="mailto:{portfolio.profile.email}"
						aria-label="Email"
						class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-cyan-400"
					>
						<Mail class="h-4 w-4" />
						Email
					</a>
					<a
						href={portfolio.profile.socials.telegram}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Telegram"
						class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/70 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-cyan-400"
					>
						<Send class="h-4 w-4" />
						Telegram
					</a>
				</div>
			</div>

			<!-- Right portrait card -->
			<div class="flex justify-center lg:col-span-5 lg:justify-end">
				<div class="relative w-full max-w-xs sm:max-w-sm">
					<div
						class="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500/40 via-indigo-500/30 to-violet-500/40 opacity-75 blur-xl"
					></div>
					<div
						class="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-3 shadow-2xl dark:border-slate-800 dark:bg-slate-900/90"
					>
						<div class="aspect-[4/4.3] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
							<img
								src="{base}/{portfolio.profile.avatar}"
								alt={portfolio.profile.name}
								class="h-full w-full object-cover object-top"
							/>
						</div>
						<div class="mt-3 flex items-center justify-between px-1.5 py-1">
							<div>
								<p class="text-sm font-bold text-slate-900 dark:text-white">{portfolio.profile.name}</p>
								<p class="text-xs text-slate-500 dark:text-slate-400">{portfolio.profile.role}</p>
							</div>
							<span
								class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
							>
								<MapPin class="h-3 w-3 text-cyan-500" />
								{portfolio.profile.location}
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
