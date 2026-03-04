<script>
	import { onMount } from 'svelte';

	let scrolled = false;
	let menuOpen = false;
	let activeSection = 'hero';

	const navLinks = [
		{ href: '#story', label: 'Our Story' },
		{ href: '#process', label: 'Process' },
		{ href: '#collection', label: 'Collection' },
		{ href: '#testimonials', label: 'Testimonials' },
		{ href: '#contact', label: 'Contact' }
	];

	onMount(() => {
		const handleScroll = () => {
			scrolled = window.scrollY > 60;

			// Update active section
			const sections = document.querySelectorAll('section[id]');
			sections.forEach((section) => {
				const rect = section.getBoundingClientRect();
				if (rect.top <= 120 && rect.bottom >= 120) {
					activeSection = section.id;
				}
			});
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		return () => window.removeEventListener('scroll', handleScroll);
	});

	function smoothScroll(e, href) {
		e.preventDefault();
		menuOpen = false;
		const target = document.querySelector(href);
		if (target) {
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	}
</script>

<nav
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 {scrolled
		? 'bg-cream/95 backdrop-blur-md shadow-sm shadow-bark/5 py-3'
		: 'bg-transparent py-5'}"
>
	<div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
		<!-- Logo -->
		<a
			href="#hero"
			on:click={(e) => smoothScroll(e, '#hero')}
			class="flex items-center gap-3 group"
			aria-label="Silver Star Rings home"
		>
			<img
				src="/logo.png"
				alt="Silver Star Rings"
				class="w-10 h-10 object-contain transition-transform duration-500 group-hover:rotate-12"
			/>
			<div class="hidden sm:block">
				<span class="font-display text-bark font-semibold text-lg leading-none block">Silver Star</span>
				<span class="font-body text-olive text-[10px] tracking-[0.3em] uppercase leading-none">Ring Co</span>
			</div>
		</a>

		<!-- Desktop Nav -->
		<ul class="hidden lg:flex items-center gap-8">
			{#each navLinks as link}
				<li>
					<a
						href={link.href}
						on:click={(e) => smoothScroll(e, link.href)}
						class="nav-link {activeSection === link.href.slice(1) ? 'text-bark after:w-full' : ''}"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>

		<!-- CTA -->
		<div class="hidden lg:flex items-center gap-4">
			<a
				href="#collection"
				on:click={(e) => smoothScroll(e, '#collection')}
				class="btn-crimson text-[11px] py-3 px-6"
			>
				Shop Now
			</a>
		</div>

		<!-- Mobile Hamburger -->
		<button
			class="lg:hidden flex flex-col gap-1.5 p-2 group"
			on:click={() => (menuOpen = !menuOpen)}
			aria-label="Toggle menu"
			aria-expanded={menuOpen}
		>
			<span
				class="w-6 h-px bg-bark transition-all duration-300 {menuOpen
					? 'rotate-45 translate-y-2.5'
					: ''}"
			></span>
			<span
				class="w-6 h-px bg-bark transition-all duration-300 {menuOpen ? 'opacity-0' : ''}"
			></span>
			<span
				class="w-6 h-px bg-bark transition-all duration-300 {menuOpen
					? '-rotate-45 -translate-y-2'
					: ''}"
			></span>
		</button>
	</div>

	<!-- Mobile Menu -->
	<div
		class="lg:hidden overflow-hidden transition-all duration-500 ease-in-out {menuOpen
			? 'max-h-screen opacity-100'
			: 'max-h-0 opacity-0'}"
	>
		<div class="bg-cream/98 backdrop-blur-md border-t border-olive/10 px-6 py-6">
			<ul class="flex flex-col gap-5">
				{#each navLinks as link}
					<li>
						<a
							href={link.href}
							on:click={(e) => smoothScroll(e, link.href)}
							class="font-body text-sm tracking-[0.2em] uppercase text-bark/80 hover:text-bark transition-colors duration-200"
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
			<div class="mt-6 pt-5 border-t border-olive/10">
				<a
					href="#collection"
					on:click={(e) => smoothScroll(e, '#collection')}
					class="btn-crimson w-full justify-center"
				>
					Shop Collection
				</a>
			</div>
		</div>
	</div>
</nav>
