<script lang="ts">
	import { portfolio } from '../data/portfolio';
	import { Award, Briefcase, Cpu, GraduationCap } from 'lucide-svelte';

	const icons = [Briefcase, GraduationCap, Award, Cpu];
</script>

<section id="about" class="py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10">
			<p class="font-mono text-xs font-semibold tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
				01 // About
			</p>
			<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
				Engineering with clarity &amp; impact
			</h2>
		</div>

		<!-- Bento Grid -->
		<div class="grid gap-4 md:grid-cols-12">
			<!-- Bio Card -->
			<div
				class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm md:col-span-7 md:p-8 dark:border-slate-800/80 dark:bg-slate-900/60"
			>
				<h3 class="text-lg font-bold text-slate-900 dark:text-white">
					Full-Stack Software Engineer &amp; GenAI Builder
				</h3>
				<div class="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
					{#each portfolio.profile.aboutParagraphs as paragraph}
						<p>{paragraph}</p>
					{/each}
				</div>
			</div>

			<!-- 4 Highlight Bento Cards -->
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-5">
				{#each portfolio.highlights as item, i}
					{@const Icon = icons[i % icons.length]}
					<div
						class="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-colors hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
					>
						<div
							class="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
						>
							<Icon class="h-4 w-4" />
						</div>
						<div class="mt-4">
							<p class="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
								{item.label}
							</p>
							<p class="mt-1 text-base font-bold text-slate-900 dark:text-white">{item.value}</p>
							<p class="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{item.sub}</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
