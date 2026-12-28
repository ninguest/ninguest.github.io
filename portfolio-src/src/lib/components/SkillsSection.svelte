<script lang="ts">
	import { portfolio } from '../data/portfolio';
</script>

<section id="skills" class="py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 max-w-2xl">
			<p class="font-mono text-xs font-semibold tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
				02 // Skills &amp; Stack
			</p>
			<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
				Tools I work with
			</h2>
			<p class="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
				{portfolio.profile.skillsQuote}
			</p>
		</div>

		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each portfolio.skills as group}
				<div
					class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
				>
					<h3 class="font-mono text-xs font-semibold tracking-wider text-cyan-700 uppercase dark:text-cyan-400">
						{group.title}
					</h3>
					<div class="mt-4 flex flex-wrap gap-2">
						{#each group.items as skill}
							<span
								class="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-cyan-500/40 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300 dark:hover:text-cyan-300"
							>
								{skill}
							</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
