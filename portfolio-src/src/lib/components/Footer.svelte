<script lang="ts">
	import { portfolio } from '$lib/data/portfolio';
	import { ArrowUp } from 'lucide-svelte';
</script>

<footer class="border-t border-slate-200/80 py-8 dark:border-slate-800/80">
	<div
		class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400"
	>
		<p>
			&copy; {portfolio.profile.name} <span class="mx-1.5 text-slate-400">•</span>
			Built with SvelteKit &amp; Tailwind CSS <span class="mx-1.5 text-slate-400">•</span>
			Updated {portfolio.profile.lastUpdated}
		</p>
		<a
			href="#top"
			class="inline-flex items-center gap-1 font-medium text-slate-600 transition-colors hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
		>
			Back to top
			<ArrowUp class="h-3.5 w-3.5" />
		</a>
	</div>
</footer>
