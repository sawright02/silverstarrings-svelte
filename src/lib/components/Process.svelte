<script>
	import { intersect, stagger } from '$lib/useIntersect.js';

	const steps = [
		{
			number: '01',
			title: 'Source & Select',
			description:
				'We hunt estate sales, antique markets, and family collections for sterling silver spoons with character — engravings, patterns, stories.',
			icon: `<path d="M21 10H3M21 6H3M21 14H3M21 18H3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`
		},
		{
			number: '02',
			title: 'Clean & Anneal',
			description:
				'Each spoon is cleaned, assessed, then heated with a torch to soften the metal for shaping — a process called annealing.',
			icon: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="currentColor"/>`
		},
		{
			number: '03',
			title: 'Shape & Size',
			description:
				'Using ring mandrels and hammers, we carefully curve and close each piece to your exact finger size without losing the spoon\'s details.',
			icon: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/>`
		},
		{
			number: '04',
			title: 'Polish & Finish',
			description:
				'Multiple rounds of polishing bring out the silver\'s natural brilliance while preserving the aged patina and original engravings.',
			icon: `<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z" stroke="currentColor" stroke-width="1.5" fill="none"/>`
		}
	];
</script>

<section id="process" class="relative py-28 lg:py-40 bg-texture overflow-hidden">
	<!-- Background accent -->
	<div class="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-olive/30 to-transparent"></div>

	<div class="max-w-7xl mx-auto px-6">
		<!-- Section header -->
		<div class="text-center mb-20" use:intersect>
			<div class="section-reveal">
				<span class="label-tag mb-4 block">The Craft</span>
				<h2 class="font-display text-display-lg text-bark leading-tight mb-4">
					How a Spoon Becomes<br /><em class="text-crimson font-light">a Ring</em>
				</h2>
				<p class="font-body text-bark-muted text-lg max-w-xl mx-auto mt-4 leading-relaxed">
					Each piece takes 4–8 hours of focused handwork. No shortcuts, no machines —
					just skilled hands, fire, and time.
				</p>
			</div>
		</div>

		<!-- Process steps -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6" use:stagger={{ baseDelay: 100, stagger: 180 }}>
			{#each steps as step, i}
				<div class="stagger-child process-step group">
					<!-- Step number + icon -->
					<div class="relative mb-8">
						<div class="w-20 h-20 rounded-full border-2 border-olive/20 flex items-center justify-center mx-auto bg-cream relative z-10 transition-all duration-500 group-hover:border-olive group-hover:bg-olive/5">
							<svg width="28" height="28" viewBox="0 0 24 24" fill="none" class="text-olive transition-transform duration-500 group-hover:scale-110">
								{@html step.icon}
							</svg>
						</div>
						<div class="absolute -top-2 -right-2 w-8 h-8 bg-crimson/10 rounded-full flex items-center justify-center mx-auto" style="left: calc(50% + 20px)">
							<span class="font-body text-[10px] font-semibold text-crimson tracking-wider">{step.number}</span>
						</div>

						<!-- Connector line (desktop) -->
						{#if i < steps.length - 1}
							<div class="hidden lg:block absolute top-10 left-[calc(50%+40px)] right-0 h-px bg-olive/15 z-0"></div>
						{/if}
					</div>

					<h3 class="font-display text-bark text-xl font-semibold mb-3 transition-colors duration-300 group-hover:text-olive">
						{step.title}
					</h3>
					<p class="font-body text-bark-muted text-sm leading-relaxed max-w-[200px] mx-auto">
						{step.description}
					</p>
				</div>
			{/each}
		</div>

		<!-- Bottom CTA banner -->
		<div class="mt-24 bg-olive/8 border border-olive/15 p-10 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8" use:intersect={{ delay: 100 }}>
			<div class="section-reveal text-center lg:text-left">
				<h3 class="font-display text-bark text-2xl lg:text-3xl font-semibold mb-2">
					Want to watch it happen?
				</h3>
				<p class="font-body text-bark-muted text-base">
					Follow along on Instagram for behind-the-scenes studio content.
				</p>
			</div>
			<div class="section-reveal flex-shrink-0">
				<a
					href="https://instagram.com"
					target="_blank"
					rel="noopener noreferrer"
					class="btn-primary flex items-center gap-3"
				>
					<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
						<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
					</svg>
					Follow @silverstarrings
				</a>
			</div>
		</div>
	</div>
</section>
