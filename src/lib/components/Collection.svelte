<script>
	import { intersect, stagger } from '$lib/useIntersect.js';

	let selectedRing = null;

	const rings = [
		{
			id: 1,
			name: 'The Tennessee Rose',
			spoon: '1920s Floral Pattern',
			material: 'Sterling Silver',
			size: 'Sizes 5–12',
			price: '$68',
			tag: 'Bestseller',
			tagColor: 'bg-crimson',
			description:
				'Carved from a 1920s rose-patterned spoon, this ring features delicate floral detailing along the band. Each piece is unique — no two roses bloom the same way.',
			accent: 'from-crimson/20',
			svgPath: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" fill="currentColor" opacity="0.6"/>`
		},
		{
			id: 2,
			name: 'Chattanooga Crown',
			spoon: '1940s Hotel Silver',
			material: 'Sterling Silver',
			size: 'Sizes 5–13',
			price: '$72',
			tag: 'New',
			tagColor: 'bg-olive',
			description:
				'Sourced from a Chattanooga hotel\'s silverware collection, this bold band carries a regal stamped crown pattern. Wide profile, strong presence.',
			accent: 'from-olive/20',
			svgPath: `<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.6"/>`
		},
		{
			id: 3,
			name: 'Vine & Leaf',
			spoon: '1910s Vintage Pattern',
			material: 'Sterling Silver',
			size: 'Sizes 4–11',
			price: '$65',
			tag: 'Limited',
			tagColor: 'bg-bark-light',
			description:
				'Graceful vine tendrils wrap around the band from a rare 1910s flatware set. Only 3 rings possible from this spoon — a true collector\'s piece.',
			accent: 'from-bark/20',
			svgPath: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.6"/><path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.6"/>`
		},
		{
			id: 4,
			name: 'The Plain Star',
			spoon: '1950s Monogrammed',
			material: 'Sterling Silver',
			size: 'Sizes 5–12',
			price: '$58',
			tag: 'Classic',
			tagColor: 'bg-bark-muted',
			description:
				'For those who let the silver speak for itself. Smooth, polished band from a 1950s monogrammed spoon. The monogram sits subtly on the inner band.',
			accent: 'from-cream-dark/40',
			svgPath: `<rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.6"/><path d="M9 12h6M12 9v6" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>`
		},
		{
			id: 5,
			name: 'Southern Belle',
			spoon: '1930s Art Deco',
			material: 'Sterling Silver',
			size: 'Sizes 4–10',
			price: '$75',
			tag: 'Staff Pick',
			tagColor: 'bg-crimson',
			description:
				'Art deco geometry meets Southern grace. This 1930s silver spoon yields a slender, geometric-patterned ring that\'s all elegance and structure.',
			accent: 'from-crimson/15',
			svgPath: `<polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" stroke="currentColor" stroke-width="1.5" fill="none" opacity="0.6"/>`
		},
		{
			id: 6,
			name: 'Ridge & Row',
			spoon: '1960s Reed Pattern',
			material: 'Sterling Silver',
			size: 'Sizes 6–14',
			price: '$62',
			tag: 'Wide Band',
			tagColor: 'bg-olive',
			description:
				'Vertical reed lines from a 1960s pattern give this wider band a textured, architectural look. A favorite for those who like bold, tactile jewelry.',
			accent: 'from-olive/15',
			svgPath: `<path d="M4 6h16M4 10h16M4 14h16M4 18h16" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>`
		}
	];

	function openModal(ring) {
		selectedRing = ring;
	}
	function closeModal() {
		selectedRing = null;
	}
</script>

<section id="collection" class="relative py-28 lg:py-40 bg-cream-dark overflow-hidden">
	<div class="max-w-7xl mx-auto px-6">
		<!-- Header -->
		<div class="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-16" use:intersect>
			<div class="section-reveal">
				<span class="label-tag mb-4 block">The Collection</span>
				<h2 class="font-display text-display-lg text-bark leading-tight">
					One of a Kind,<br /><em class="text-olive font-light">Made for You</em>
				</h2>
			</div>
			<div class="section-reveal">
				<p class="font-body text-bark-muted text-base max-w-sm text-right leading-relaxed hidden lg:block">
					Each ring is listed once — when it's gone, it's gone.
					Custom orders always welcome.
				</p>
			</div>
		</div>

		<!-- Ring Grid -->
		<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" use:stagger={{ baseDelay: 50, stagger: 100 }}>
			{#each rings as ring}
				<div class="stagger-child ring-card" on:click={() => openModal(ring)} role="button" tabindex="0" on:keydown={(e) => e.key === 'Enter' && openModal(ring)} aria-label="View {ring.name}">
					<!-- Image area -->
					<div class="relative aspect-[4/3] bg-gradient-to-br {ring.accent} to-cream overflow-hidden">
						<div class="absolute inset-0 flex items-center justify-center">
							<svg width="80" height="80" viewBox="0 0 24 24" fill="none" class="text-bark/20">
								{@html ring.svgPath}
							</svg>
						</div>
						<!-- Silver shimmer effect -->
						<div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

						<!-- Tag -->
						<div class="absolute top-4 left-4">
							<span class="font-body text-[10px] tracking-widest uppercase text-cream {ring.tagColor} px-3 py-1.5 font-medium">
								{ring.tag}
							</span>
						</div>

						<!-- Hover overlay content -->
						<div class="absolute inset-0 flex items-end p-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
							<button class="btn-crimson w-full justify-center text-[10px] py-3">
								View Details
							</button>
						</div>
					</div>

					<!-- Card content -->
					<div class="p-6">
						<div class="flex items-start justify-between mb-3">
							<div>
								<h3 class="font-display text-bark text-xl font-semibold leading-tight mb-1">{ring.name}</h3>
								<p class="font-body text-bark-muted text-xs tracking-wide">{ring.spoon}</p>
							</div>
							<div class="font-display text-crimson text-xl font-semibold flex-shrink-0 ml-4">{ring.price}</div>
						</div>

						<div class="flex items-center justify-between">
							<span class="font-body text-bark-muted text-xs tracking-widest uppercase">{ring.size}</span>
							<span class="font-body text-olive text-xs tracking-widest uppercase">{ring.material}</span>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<!-- Bottom CTA -->
		<div class="text-center mt-16" use:intersect={{ delay: 100 }}>
			<div class="section-reveal">
				<p class="font-body text-bark-muted mb-6 text-base">
					Don't see your perfect ring? We do custom commissions.
				</p>
				<a href="#contact" class="btn-outline" on:click|preventDefault={() => {
					document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
				}}>
					Request a Custom Ring
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Ring Detail Modal -->
{#if selectedRing}
	<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_noninteractive_element_interactions -->
	<div
		class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-bark/70 backdrop-blur-sm"
		on:click={closeModal}
		role="dialog"
		aria-modal="true"
		tabindex="-1"
		aria-label="{selectedRing.name} details"
	>
		<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_noninteractive_element_interactions -->
		<div
			class="bg-cream max-w-lg w-full shadow-2xl relative animate-scale-in"
			on:click|stopPropagation
			role="document"
		>
			<!-- Modal header image -->
			<div class="relative aspect-[16/7] bg-gradient-to-br {selectedRing.accent} to-cream flex items-center justify-center">
				<svg width="100" height="100" viewBox="0 0 24 24" fill="none" class="text-bark/15">
					{@html selectedRing.svgPath}
				</svg>
				<button
					on:click={closeModal}
					class="absolute top-4 right-4 w-10 h-10 bg-cream/80 flex items-center justify-center hover:bg-cream transition-colors"
					aria-label="Close modal"
				>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M18 6L6 18M6 6l12 12"/>
					</svg>
				</button>
				<div class="absolute top-4 left-4">
					<span class="font-body text-[10px] tracking-widest uppercase text-cream {selectedRing.tagColor} px-3 py-1.5 font-medium">
						{selectedRing.tag}
					</span>
				</div>
			</div>

			<!-- Modal content -->
			<div class="p-8">
				<div class="flex items-start justify-between mb-4">
					<div>
						<h3 class="font-display text-bark text-2xl font-semibold">{selectedRing.name}</h3>
						<p class="font-body text-bark-muted text-sm mt-1">{selectedRing.spoon}</p>
					</div>
					<div class="font-display text-crimson text-2xl font-semibold">{selectedRing.price}</div>
				</div>

				<p class="font-body text-bark-muted text-base leading-relaxed mb-6">{selectedRing.description}</p>

				<div class="grid grid-cols-2 gap-4 mb-8">
					<div class="bg-cream-dark p-3">
						<div class="font-body text-[10px] tracking-widest uppercase text-olive mb-1">Material</div>
						<div class="font-body text-bark text-sm font-medium">{selectedRing.material}</div>
					</div>
					<div class="bg-cream-dark p-3">
						<div class="font-body text-[10px] tracking-widest uppercase text-olive mb-1">Sizing</div>
						<div class="font-body text-bark text-sm font-medium">{selectedRing.size}</div>
					</div>
				</div>

				<div class="flex gap-3">
					<a
						href="#contact"
						on:click={() => {
							closeModal();
							setTimeout(() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }), 100);
						}}
						class="btn-crimson flex-1 justify-center"
					>
						Order This Ring
					</a>
					<button on:click={closeModal} class="btn-outline px-5">
						Close
					</button>
				</div>
			</div>
		</div>
	</div>
{/if}
