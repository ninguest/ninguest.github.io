<script lang="ts">
	import { base } from '$app/paths';
	import { portfolio } from '../data/portfolio';
	import { Sun, Moon, Menu, X, FileText } from 'lucide-svelte';
	import { onMount } from 'svelte';

	let isDark = $state(true);
	let mobileOpen = $state(false);
	let scrolled = $state(false);

	const navLinks = [
		{ label: 'About', href: '#about' },
		{ label: 'Skills', href: '#skills' },
		{ label: 'Experience', href: '#experience' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Contact', href: '#contact' }
	];

	onMount(() => {
		isDark = document.documentElement.classList.contains('dark');
		const onScroll = () => {
			scrolled = window.scrollY > 20;
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function toggleTheme() {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);
		try {
			localStorage.setItem('theme', isDark ? 'dark' : 'light');
		} catch {}
	}
</script>

<header
	class="fixed inset-x-0 top-0 z-50 transition-all duration-300 {scrolled
		? 'border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#070b14]/80'
		: 'bg-transparent'}"
>
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
		<a
			href="#top"
			class="group flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 dark:text-white"
		>
			<span
				class="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 font-mono text-xs font-bold text-white shadow-sm shadow-cyan-500/20 transition-transform group-hover:scale-105"
			>
				YC
			</span>
			<span>{portfolio.profile.name}</span>
		</a>

		<!-- Desktop Nav -->
		<nav class="hidden items-center gap-1 md:flex" aria-label="Main navigation">
			{#each navLinks as link}
				<a
					href={link.href}
					class="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			<a
				href="{base}/resume"
				target="_blank"
				rel="noopener noreferrer"
				class="hidden items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-700 transition-all hover:border-cyan-500/60 hover:bg-cyan-500/20 sm:inline-flex dark:text-cyan-300"
			>
				<FileText class="h-3.5 w-3.5" />
				Resume
			</a>

			<button
				onclick={toggleTheme}
				aria-label="Toggle color theme"
				class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800"
			>
				{#if isDark}
					<Sun class="h-4 w-4" />
				{:else}
					<Moon class="h-4 w-4" />
				{/if}
			</button>

			<button
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-label="Toggle navigation menu"
				aria-expanded={mobileOpen}
				class="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800"
			>
				{#if mobileOpen}
					<X class="h-4 w-4" />
				{:else}
					<Menu class="h-4 w-4" />
				{/if}
			</button>
		</div>
	</div>

	<!-- Mobile Drawer -->
	{#if mobileOpen}
		<div
			class="border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur-xl md:hidden dark:border-slate-800 dark:bg-[#070b14]/95"
		>
			<div class="flex flex-col gap-1">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={() => (mobileOpen = false)}
						class="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80"
					>
						{link.label}
					</a>
				{/each}
				<a
					href="{base}/resume"
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => (mobileOpen = false)}
					class="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
				>
					<FileText class="h-4 w-4" />
					View Printable Resume
				</a>
			</div>
		</div>
	{/if}
</header>
