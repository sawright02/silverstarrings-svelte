<script>
	import { onMount } from 'svelte';

	let loaded = false;
	let parallaxY = 0;

	onMount(() => {
		setTimeout(() => (loaded = true), 100);

		const handleParallax = () => {
			parallaxY = window.scrollY * 0.35;
		};
		window.addEventListener('scroll', handleParallax, { passive: true });
		return () => window.removeEventListener('scroll', handleParallax);
	});

	function smoothScroll(e, href) {
		e.preventDefault();
		const target = document.querySelector(href);
		if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
</script>

<section id="hero" class="relative min-h-screen flex items-center overflow-hidden bg-texture grain-overlay">
	<!-- Decorative Background Elements -->
	<div class="absolute inset-0 pointer-events-none" style="transform: translateY({parallaxY}px)">
		<!-- Large faint ring outline top-right -->
		<div class="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full border border-olive/8 animate-spin-slow"></div>
		<div class="absolute -top-10 -right-10 w-[380px] h-[380px] rounded-full border border-olive/6 animate-spin-slow" style="animation-direction: reverse; animation-duration: 18s"></div>
		<!-- Bottom left circle -->
		<div class="absolute -bottom-32 -left-32 w-[600px] h-[600px] rounded-full border border-crimson/5"></div>
		<div class="absolute -bottom-16 -left-16 w-[400px] h-[400px] rounded-full border border-crimson/4"></div>
	</div>

	<!-- Floating star decorations -->
	<div class="absolute top-1/4 right-1/4 pointer-events-none animate-float opacity-20" style="animation-delay: 0.5s">
		<svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="text-olive">
			<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z" fill="currentColor"/>
		</svg>
	</div>
	<div class="absolute bottom-1/3 left-1/5 pointer-events-none animate-float opacity-15" style="animation-delay: 2s">
		<svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="text-crimson">
			<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z" fill="currentColor"/>
		</svg>
	</div>

	<div class="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-12 w-full">
		<div class="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
			<!-- Text Content -->
			<div class="flex flex-col justify-center">
				<div
					class="transition-all duration-700 ease-out {loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
					style="transition-delay: 200ms"
				>
					<span class="label-tag mb-4 block">Est. 2026 · Chattanooga, TN</span>
				</div>

				<h1
					class="font-display text-display-xl text-bark leading-[1.05] mb-6 transition-all duration-700 ease-out {loaded
						? 'opacity-100 translate-y-0'
						: 'opacity-0 translate-y-8'}"
					style="transition-delay: 350ms"
				>
					Every Spoon<br />
					<em class="text-olive font-light">Becomes</em><br />
					a Story
				</h1>

				<p
					class="font-body text-bark-muted text-lg leading-relaxed max-w-md mb-10 transition-all duration-700 ease-out {loaded
						? 'opacity-100 translate-y-0'
						: 'opacity-0 translate-y-8'}"
					style="transition-delay: 500ms"
				>
					Handcrafted sterling silver rings, each one born from a vintage spoon with its own history.
					Wearable heirlooms made one at a time in Chattanooga.
				</p>

				<div
					class="flex flex-wrap gap-4 transition-all duration-700 ease-out {loaded
						? 'opacity-100 translate-y-0'
						: 'opacity-0 translate-y-8'}"
					style="transition-delay: 650ms"
				>
					<a href="#collection" on:click={(e) => smoothScroll(e, '#collection')} class="btn-crimson">
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
							<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
							<line x1="3" y1="6" x2="21" y2="6"/>
							<path d="M16 10a4 4 0 01-8 0"/>
						</svg>
						Shop Collection
					</a>
					<a href="#story" on:click={(e) => smoothScroll(e, '#story')} class="btn-outline">
						Our Story
					</a>
				</div>

				<!-- Stats -->
				<div
					class="flex gap-10 mt-14 pt-10 border-t border-olive/15 transition-all duration-700 ease-out {loaded
						? 'opacity-100 translate-y-0'
						: 'opacity-0 translate-y-8'}"
					style="transition-delay: 800ms"
				>
					{#each [['100%', 'Sterling Silver'], ['1 of 1', 'Each Design'], ['Handmade', 'In Chattanooga']] as [stat, label]}
						<div>
							<div class="font-display text-2xl text-bark font-semibold">{stat}</div>
							<div class="font-body text-xs tracking-widest uppercase text-bark-muted mt-1">{label}</div>
						</div>
					{/each}
				</div>
			</div>

			<!-- Hero Visual -->
			<div
				class="relative flex items-center justify-center transition-all duration-1000 ease-out {loaded
					? 'opacity-100 scale-100'
					: 'opacity-0 scale-95'}"
				style="transition-delay: 300ms"
			>
				<!-- Main ring showcase placeholder -->
				<div class="relative w-full max-w-[480px] aspect-square">
					<!-- Outer decorative ring -->
					<div class="absolute inset-0 rounded-full border-2 border-olive/15 animate-spin-slow"></div>
					<div class="absolute inset-4 rounded-full border border-olive/10 animate-spin-slow" style="animation-direction: reverse; animation-duration: 16s"></div>

					<!-- Center logo / showcase -->
					<div class="absolute inset-0 flex items-center justify-center">
						<div class="relative animate-float">
							<!-- Glow -->
							<div class="absolute inset-0 bg-olive/10 rounded-full blur-3xl scale-150"></div>
							<img
								src="/logo.png"
								alt="Silver Star Rings"
								class="relative w-56 h-56 object-contain drop-shadow-2xl"
							/>
						</div>
					</div>

					<!-- Orbiting dots -->
					{#each [0, 72, 144, 216, 288] as angle, i}
						<div
							class="absolute w-2 h-2 rounded-full {i % 2 === 0 ? 'bg-olive' : 'bg-crimson'} opacity-40 animate-pulse-soft"
							style="
								top: calc(50% + {Math.sin((angle * Math.PI) / 180) * 46}% - 4px);
								left: calc(50% + {Math.cos((angle * Math.PI) / 180) * 46}% - 4px);
								animation-delay: {i * 0.4}s
							"
						></div>
					{/each}
				</div>

				<!-- Floating badge -->
				<div class="absolute bottom-4 right-4 bg-cream/90 backdrop-blur-sm border border-olive/20 px-4 py-3 shadow-lg">
					<div class="font-body text-xs tracking-widest uppercase text-olive mb-0.5">Free Sizing</div>
					<div class="font-display text-bark font-semibold text-sm">Every Order</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Scroll indicator -->
	<div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
		<span class="font-body text-xs tracking-[0.3em] uppercase text-bark-muted">Scroll</span>
		<svg width="16" height="24" viewBox="0 0 16 24" fill="none" class="text-olive">
			<rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" stroke-width="1.5"/>
			<circle cx="8" cy="8" r="2.5" fill="currentColor" class="animate-bounce"/>
		</svg>
	</div>
</section>
