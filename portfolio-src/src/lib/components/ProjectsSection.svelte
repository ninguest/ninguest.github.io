<script lang="ts">
	import { base } from '$app/paths';
	import { portfolio, type ProjectCategory } from '$lib/data/portfolio';
	import { ArrowUpRight, Sparkles } from 'lucide-svelte';

	type Filter = 'All' | ProjectCategory;
	const filters: Filter[] = ['All', 'Personal', 'University', 'Internship'];

	let activeFilter = $state<Filter>('All');

	const featuredProjects = portfolio.projects.filter((p) => p.featured);
	const filteredProjects = $derived(
		activeFilter === 'All'
			? portfolio.projects
			: portfolio.projects.filter((p) => p.category === activeFilter)
	);

	function resolveImg(src: string) {
		return src.startsWith('http') ? src : `${base}/${src}`;
	}
</script>

<section id="projects" class="py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
			<div>
				<p class="font-mono text-xs font-semibold tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
					04 // Projects
				</p>
				<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
					Selected work &amp; experiments
				</h2>
			</div>
			<p class="max-w-md text-sm text-slate-600 dark:text-slate-400">
				A curated collection of industry capstones, IoT systems, desktop utilities, and university builds.
			</p>
		</div>

		<!-- Featured Spotlight -->
		<div class="mb-14">
			<div class="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
				<Sparkles class="h-3.5 w-3.5 text-cyan-500" />
				Featured Highlights
			</div>

			<div class="grid gap-6 lg:grid-cols-3">
				{#each featuredProjects as project}
					<article
						class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/5 dark:border-slate-800/80 dark:bg-slate-900/70"
					>
						<div class="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
							<img
								src={resolveImg(project.image)}
								alt={project.title}
								loading="lazy"
								class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							/>
							<span
								class="absolute top-3 left-3 rounded-full bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md"
							>
								{project.category}
							</span>
						</div>

						<div class="flex flex-1 flex-col p-5">
							<h3 class="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
							<p class="mt-1 text-xs font-medium text-cyan-700 dark:text-cyan-400">{project.subtitle}</p>
							<p class="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
								{project.description}
							</p>

							<div class="mt-4 flex flex-wrap gap-1.5">
								{#each project.tech as tag}
									<span
										class="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
									>
										{tag}
									</span>
								{/each}
							</div>

							<div class="mt-5 flex flex-wrap items-center gap-4">
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-600 transition-colors hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
								>
									{project.linkLabel ?? 'View Project'}
									<ArrowUpRight class="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								</a>
								{#if project.secondaryLink}
									<a
										href={project.secondaryLink}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
									>
										{project.secondaryLinkLabel ?? 'Store'}
										<ArrowUpRight class="h-3.5 w-3.5" />
									</a>
								{/if}
							</div>
						</div>
					</article>
				{/each}
			</div>
		</div>

		<!-- Filter Bar -->
		<div class="mb-6 flex flex-wrap items-center justify-between gap-4">
			<h3 class="text-lg font-bold text-slate-900 dark:text-white">
				All Projects <span class="font-mono text-sm font-normal text-slate-500">({filteredProjects.length})</span>
			</h3>

			<div
				class="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900/80"
				role="tablist"
				aria-label="Filter projects by category"
			>
				{#each filters as f}
					<button
						role="tab"
						aria-selected={activeFilter === f}
						onclick={() => (activeFilter = f)}
						class="rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all {activeFilter === f
							? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-sm'
							: 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'}"
					>
						{f}
					</button>
				{/each}
			</div>
		</div>

		<!-- All Projects Grid (Always-visible details, mobile-friendly) -->
		<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
			{#each filteredProjects as project (project.title)}
				<article
					class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
				>
					<div class="relative aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
						<img
							src={resolveImg(project.image)}
							alt={project.title}
							loading="lazy"
							class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
						/>
						<span
							class="absolute top-2.5 left-2.5 rounded-full bg-slate-950/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-100 backdrop-blur-md"
						>
							{project.category}
						</span>
					</div>

					<div class="flex flex-1 flex-col p-4">
						<h4 class="text-base font-bold text-slate-900 dark:text-white">{project.title}</h4>
						<p class="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
							{project.description}
						</p>

						<div class="mt-3 flex flex-wrap gap-1">
							{#each project.tech as tag}
								<span
									class="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:bg-slate-800/90 dark:text-slate-300"
								>
									{tag}
								</span>
							{/each}
						</div>

						<div class="mt-4 flex flex-wrap items-center gap-3.5">
							<a
								href={project.link}
								target="_blank"
								rel="noopener noreferrer"
								class="inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
							>
								{project.linkLabel ?? 'View Project'}
								<ArrowUpRight class="h-3.5 w-3.5" />
							</a>
							{#if project.secondaryLink}
								<a
									href={project.secondaryLink}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300"
								>
									{project.secondaryLinkLabel ?? 'Store'}
									<ArrowUpRight class="h-3 w-3" />
								</a>
							{/if}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
