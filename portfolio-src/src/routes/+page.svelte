<script lang="ts">
	import { portfolio } from '$lib/data/portfolio';
	import Navbar from '$lib/components/Navbar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import AboutBento from '$lib/components/AboutBento.svelte';
	import SkillsSection from '$lib/components/SkillsSection.svelte';
	import ExperienceSection from '$lib/components/ExperienceSection.svelte';
	import ProjectsSection from '$lib/components/ProjectsSection.svelte';
	import ContactSection from '$lib/components/ContactSection.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>{portfolio.profile.name} | {portfolio.profile.role}</title>
	<meta name="description" content={portfolio.profile.summary} />
	<meta
		name="keywords"
		content="Tee Yu Cheng, Software Engineer, Full-Stack Developer, Svelte, NestJS, React, Python, GenAI, Portfolio, Singapore"
	/>
	<meta property="og:title" content="{portfolio.profile.name} | {portfolio.profile.role}" />
	<meta property="og:description" content={portfolio.profile.headline} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={portfolio.profile.website} />
</svelte:head>

<Navbar />

<main>
	<Hero />
	<AboutBento />
	<SkillsSection />
	<ExperienceSection />
	<ProjectsSection />
	<ContactSection />
</main>

<Footer />
