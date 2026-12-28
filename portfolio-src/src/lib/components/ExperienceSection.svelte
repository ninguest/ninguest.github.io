<script lang="ts">
	import { portfolio } from '$lib/data/portfolio';
	import { Briefcase, GraduationCap } from 'lucide-svelte';
</script>

<section id="experience" class="py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="mb-12">
			<p class="font-mono text-xs font-semibold tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
				03 // Background
			</p>
			<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
				Experience &amp; Education
			</h2>
		</div>

		<div class="grid gap-12 lg:grid-cols-12">
			<!-- Experience Timeline -->
			<div class="lg:col-span-7">
				<div class="mb-6 flex items-center gap-2.5">
					<div class="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
						<Briefcase class="h-4 w-4" />
					</div>
					<h3 class="text-lg font-bold text-slate-900 dark:text-white">Work Experience</h3>
				</div>

				<div class="relative space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800">
					{#each portfolio.experience as job}
						<div class="relative">
							<span
								class="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 {job.current
									? 'border-cyan-500 bg-cyan-500/20'
									: 'border-slate-300 bg-white dark:border-slate-700 dark:bg-[#070b14]'}"
							>
								{#if job.current}
									<span class="h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
								{/if}
							</span>

							<div
								class="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-colors hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
							>
								<div class="flex flex-wrap items-start justify-between gap-2">
									<div>
										<h4 class="text-base font-bold text-slate-900 dark:text-white">{job.role}</h4>
										<p class="text-sm font-medium text-cyan-700 dark:text-cyan-400">
											{job.company} <span class="text-slate-400">•</span>
											<span class="font-normal text-slate-500 dark:text-slate-400">{job.location}</span>
										</p>
									</div>
									<span
										class="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
									>
										{job.period}
									</span>
								</div>

								<ul class="mt-3.5 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
									{#each job.bullets as bullet}
										<li class="flex gap-2">
											<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-500"></span>
											<span>{bullet}</span>
										</li>
									{/each}
								</ul>

								<div class="mt-4 flex flex-wrap gap-1.5">
									{#each job.tech as t}
										<span
											class="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800/80 dark:text-slate-300"
										>
											{t}
										</span>
									{/each}
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Education -->
			<div class="lg:col-span-5">
				<div class="mb-6 flex items-center gap-2.5">
					<div class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
						<GraduationCap class="h-4 w-4" />
					</div>
					<h3 class="text-lg font-bold text-slate-900 dark:text-white">Education</h3>
				</div>

				<div class="space-y-4">
					{#each portfolio.education as edu}
						<div
							class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-colors hover:border-indigo-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
						>
							<span
								class="inline-block rounded-full bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700 dark:text-indigo-300"
							>
								{edu.period}
							</span>
							<h4 class="mt-3 text-base font-bold text-slate-900 dark:text-white">{edu.degree}</h4>
							<p class="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">{edu.institution}</p>
							<p class="mt-2 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
								{edu.honors}
							</p>
							<p class="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
								{edu.details}
							</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
