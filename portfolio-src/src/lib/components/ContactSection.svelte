<script lang="ts">
	import { portfolio } from '$lib/data/portfolio';
	import { CheckCircle2, Github, Linkedin, Mail, MessageCircle, Send } from 'lucide-svelte';

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let status = $state<'idle' | 'submitting' | 'success' | 'error'>('idle');
	let errorMsg = $state('');

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		status = 'submitting';
		errorMsg = '';

		try {
			const res = await fetch(portfolio.profile.formspreeAction, {
				method: 'POST',
				headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, email, message })
			});

			if (res.ok) {
				status = 'success';
				name = '';
				email = '';
				message = '';
			} else {
				status = 'error';
				errorMsg = 'Something went wrong. Please email me directly instead.';
			}
		} catch {
			status = 'error';
			errorMsg = 'Network error. Please email me directly instead.';
		}
	}
</script>

<section id="contact" class="py-20">
	<div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10">
			<p class="font-mono text-xs font-semibold tracking-widest text-cyan-600 uppercase dark:text-cyan-400">
				05 // Contact
			</p>
			<h2 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
				Let's connect
			</h2>
			<p class="mt-3 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
				Have an interesting engineering challenge, collaboration idea, or just want to say hi? Drop a message below or reach out directly.
			</p>
		</div>

		<div class="grid gap-8 lg:grid-cols-12">
			<!-- Direct Links -->
			<div class="space-y-3 lg:col-span-5">
				<a
					href="mailto:{portfolio.profile.email}"
					class="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
				>
					<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
						<Mail class="h-5 w-5" />
					</div>
					<div class="min-w-0">
						<p class="text-xs font-medium text-slate-500 dark:text-slate-400">Email</p>
						<p class="truncate text-sm font-semibold text-slate-900 dark:text-white">
							{portfolio.profile.email}
						</p>
					</div>
				</a>

				<a
					href={portfolio.profile.socials.linkedin}
					target="_blank"
					rel="noopener noreferrer"
					class="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
				>
					<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
						<Linkedin class="h-5 w-5" />
					</div>
					<div>
						<p class="text-xs font-medium text-slate-500 dark:text-slate-400">LinkedIn</p>
						<p class="text-sm font-semibold text-slate-900 dark:text-white">linkedin.com/in/teeyucheng</p>
					</div>
				</a>

				<a
					href={portfolio.profile.socials.github}
					target="_blank"
					rel="noopener noreferrer"
					class="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
				>
					<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-500/10 text-slate-700 dark:text-slate-300">
						<Github class="h-5 w-5" />
					</div>
					<div>
						<p class="text-xs font-medium text-slate-500 dark:text-slate-400">GitHub</p>
						<p class="text-sm font-semibold text-slate-900 dark:text-white">github.com/ninguest</p>
					</div>
				</a>

				<div class="grid grid-cols-2 gap-3">
					<a
						href={portfolio.profile.socials.telegram}
						target="_blank"
						rel="noopener noreferrer"
						class="flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-200"
					>
						<Send class="h-4 w-4 text-sky-500" />
						Telegram
					</a>
					<a
						href={portfolio.profile.socials.whatsapp}
						target="_blank"
						rel="noopener noreferrer"
						class="flex items-center justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white p-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-cyan-500/40 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-200"
					>
						<MessageCircle class="h-4 w-4 text-emerald-500" />
						WhatsApp
					</a>
				</div>
			</div>

			<!-- Form -->
			<div
				class="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800/80 dark:bg-slate-900/60"
			>
				{#if status === 'success'}
					<div class="flex flex-col items-center justify-center py-10 text-center">
						<CheckCircle2 class="h-12 w-12 text-emerald-500" />
						<h3 class="mt-4 text-lg font-bold text-slate-900 dark:text-white">Message Sent!</h3>
						<p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
							Thanks for reaching out—I'll get back to you soon.
						</p>
						<button
							onclick={() => (status = 'idle')}
							class="mt-6 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
						>
							Send another message
						</button>
					</div>
				{:else}
					<form onsubmit={handleSubmit} class="space-y-4">
						<div class="grid gap-4 sm:grid-cols-2">
							<div>
								<label for="contact-name" class="block text-xs font-semibold text-slate-700 dark:text-slate-300">
									Your Name
								</label>
								<input
									id="contact-name"
									type="text"
									bind:value={name}
									required
									placeholder="Jane Doe"
									class="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white"
								/>
							</div>
							<div>
								<label for="contact-email" class="block text-xs font-semibold text-slate-700 dark:text-slate-300">
									Your Email
								</label>
								<input
									id="contact-email"
									type="email"
									bind:value={email}
									required
									placeholder="jane@example.com"
									class="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white"
								/>
							</div>
						</div>

						<div>
							<label for="contact-message" class="block text-xs font-semibold text-slate-700 dark:text-slate-300">
								Message
							</label>
							<textarea
								id="contact-message"
								rows="5"
								bind:value={message}
								required
								placeholder="Tell me about your project or opportunity..."
								class="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-950/60 dark:text-white"
							></textarea>
						</div>

						{#if status === 'error'}
							<p class="text-xs font-medium text-rose-500">{errorMsg}</p>
						{/if}

						<button
							type="submit"
							disabled={status === 'submitting'}
							class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/35 disabled:opacity-60 sm:w-auto"
						>
							<Send class="h-4 w-4" />
							{status === 'submitting' ? 'Sending...' : 'Send Message'}
						</button>
					</form>
				{/if}
			</div>
		</div>
	</div>
</section>
