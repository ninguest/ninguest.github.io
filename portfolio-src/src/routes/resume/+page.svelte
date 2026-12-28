<script lang="ts">
	import { base } from '$app/paths';
	import { portfolio } from '$lib/data/portfolio';
	import { ArrowLeft, Download, Globe, Linkedin, Mail, Phone } from 'lucide-svelte';

	const resumeProjects = portfolio.projects.filter((p) => p.showOnResume);
</script>

<svelte:head>
	<title>{portfolio.profile.name} — Resume</title>
	<meta name="description" content="Resume of {portfolio.profile.name}, {portfolio.profile.role}." />
</svelte:head>

<div class="min-h-screen bg-slate-100 px-3 py-6 sm:px-6 sm:py-10 print:bg-white print:p-0 dark:bg-[#070b14]">
	<!-- Floating Action Bar (hidden in print) -->
	<div class="mx-auto mb-5 flex max-w-[850px] items-center justify-between gap-3 print:hidden">
		<a
			href="{base}/"
			class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
		>
			<ArrowLeft class="h-4 w-4" />
			Back to Portfolio
		</a>

		<button
			onclick={() => window.print()}
			class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition-all hover:shadow-cyan-500/35"
		>
			<Download class="h-4 w-4" />
			Download PDF
		</button>
	</div>

	<!-- Printable A4 Resume Sheet -->
	<article
		class="mx-auto max-w-[850px] rounded-2xl bg-white p-6 text-black shadow-xl sm:p-10 print:max-w-none print:rounded-none print:p-0 print:shadow-none"
		style="font-family: Calibri, Arial, sans-serif;"
	>
		<!-- Header -->
		<header class="border-b-2 border-black pb-2.5 text-center">
			<h1 class="text-2xl font-bold tracking-wide uppercase sm:text-3xl print:text-2xl">
				{portfolio.profile.name}
			</h1>
			<div
				class="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-800 print:text-[10px]"
			>
				<a href="mailto:{portfolio.profile.email}" class="inline-flex items-center gap-1 hover:underline">
					<Mail class="h-3 w-3" />
					{portfolio.profile.email}
				</a>
				<span>|</span>
				<a href="tel:{portfolio.profile.phone.replace(/\s+/g, '')}" class="inline-flex items-center gap-1 hover:underline">
					<Phone class="h-3 w-3" />
					{portfolio.profile.phone}
				</a>
				<span>|</span>
				<a
					href={portfolio.profile.socials.linkedin}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1 hover:underline"
				>
					<Linkedin class="h-3 w-3" />
					linkedin.com/in/teeyucheng
				</a>
				<span>|</span>
				<a
					href={portfolio.profile.website}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-1 hover:underline"
				>
					<Globe class="h-3 w-3" />
					ninguest.github.io/myportfolio
				</a>
			</div>
		</header>

		<!-- Summary -->
		<section class="mt-4 print:mt-3">
			<h2 class="border-b border-black pb-0.5 text-sm font-bold tracking-wide uppercase print:text-xs">
				Summary
			</h2>
			<p class="mt-1.5 text-justify text-[11px] leading-snug print:text-[10px]">
				{portfolio.profile.summary}
			</p>
		</section>

		<!-- Experience -->
		<section class="mt-4 print:mt-3">
			<h2 class="border-b border-black pb-0.5 text-sm font-bold tracking-wide uppercase print:text-xs">
				Experience
			</h2>
			<div class="mt-2 space-y-3 print:space-y-2">
				{#each portfolio.experience as job}
					<div class="break-inside-avoid text-[11px] print:text-[10px]">
						<div class="flex flex-wrap items-baseline justify-between gap-2">
							<div>
								<span class="text-[13px] font-bold print:text-[11px]">{job.role}</span>
								<div class="italic">{job.company}, {job.location}</div>
							</div>
							<span class="whitespace-nowrap italic">{job.period}</span>
						</div>
						<ul class="mt-1 list-disc space-y-0.5 pl-5 leading-snug">
							{#each job.bullets as bullet}
								<li>{bullet}</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>
		</section>

		<!-- Education -->
		<section class="mt-4 print:mt-3">
			<h2 class="border-b border-black pb-0.5 text-sm font-bold tracking-wide uppercase print:text-xs">
				Education
			</h2>
			<div class="mt-2 space-y-2 print:space-y-1.5">
				{#each portfolio.education as edu}
					<div class="break-inside-avoid text-[11px] print:text-[10px]">
						<div class="flex flex-wrap items-baseline justify-between gap-2">
							<div>
								<span class="text-[13px] font-bold print:text-[11px]">{edu.degree}</span>
								<span class="ml-1 text-[10px] font-normal">[{edu.honors}]</span>
								<div class="italic">{edu.institution}</div>
							</div>
							<span class="whitespace-nowrap italic">{edu.period}</span>
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- Projects -->
		<section class="mt-4 print:mt-3">
			<h2 class="border-b border-black pb-0.5 text-sm font-bold tracking-wide uppercase print:text-xs">
				Projects
			</h2>
			<div class="mt-2 space-y-3 print:space-y-2">
				{#each resumeProjects as proj}
					<div class="break-inside-avoid text-[11px] print:text-[10px]">
						<div class="flex flex-wrap items-baseline justify-between gap-2">
							<div>
								<span class="text-[13px] font-bold print:text-[11px]">{proj.title}</span>
								<div class="italic">{proj.subtitle}</div>
							</div>
							{#if proj.period}
								<span class="whitespace-nowrap italic">{proj.period}</span>
							{/if}
						</div>
						{#if proj.resumeBullets}
							<ul class="mt-1 list-disc space-y-0.5 pl-5 leading-snug">
								{#each proj.resumeBullets as bullet}
									<li>{bullet}</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/each}
			</div>
		</section>

		<!-- Skills -->
		<section class="mt-4 print:mt-3">
			<h2 class="border-b border-black pb-0.5 text-sm font-bold tracking-wide uppercase print:text-xs">
				Skills
			</h2>
			<div class="mt-1.5 space-y-1 text-[11px] leading-snug print:text-[10px]">
				{#each portfolio.skills as group}
					<div>
						<span class="font-bold">{group.title}:</span>
						{group.items.join(', ')}
					</div>
				{/each}
			</div>
		</section>
	</article>
</div>
