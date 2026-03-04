<script>
	import { intersect, stagger } from '$lib/useIntersect.js';
</script>

<section id="story" class="relative py-28 lg:py-40 bg-bark-texture overflow-hidden grain-overlay">
	<!-- Decorative elements -->
	<div class="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-olive/20 to-transparent"></div>
	<div class="absolute -top-40 -left-40 w-96 h-96 rounded-full border border-olive/5"></div>

	<div class="relative z-10 max-w-7xl mx-auto px-6">
		<!-- Section header -->
		<div class="max-w-xl mb-20" use:intersect={{ delay: 0 }}>
			<div class="section-reveal">
				<span class="label-tag text-olive-muted mb-4 block">The Silver Star Story</span>
				<h2 class="font-display text-display-lg text-cream leading-tight mb-6">
					Turning Forgotten<br /><em class="text-olive font-light">Silver Into Art</em>
				</h2>
				<div class="w-16 h-px bg-crimson mb-6"></div>
			</div>
		</div>

		<div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
			<!-- Left: Story text -->
			<div use:stagger={{ baseDelay: 100, stagger: 150 }}>
				<p class="stagger-child font-body text-cream/75 text-lg leading-relaxed mb-6">
					It started with a box of silver spoons from an estate sale — each one engraved, ornate,
					carrying the weight of someone's history. Stella couldn't bring herself to let them disappear.
				</p>
				<p class="stagger-child font-body text-cream/75 text-lg leading-relaxed mb-6">
					Armed with metalworking tools and a deep respect for the craft, she began transforming those
					forgotten utensils into wearable art. Each ring preserves the original patina, engravings,
					and character of the spoon it came from.
				</p>
				<p class="stagger-child font-body text-cream/75 text-lg leading-relaxed mb-10">
					From a small studio in Chattanooga's North Shore, Silver Star Rings ships one-of-a-kind pieces
					to people who understand that jewelry should mean something.
				</p>

				<div class="stagger-child flex items-center gap-4">
					<div class="w-12 h-12 rounded-full bg-olive/20 border border-olive/30 flex items-center justify-center flex-shrink-0">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-olive-light">
							<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z"/>
						</svg>
					</div>
					<div>
						<div class="font-display text-cream font-semibold text-lg leading-tight">Stella Wright</div>
						<div class="font-body text-olive-muted text-xs tracking-widest uppercase mt-0.5">Founder & Artisan</div>
					</div>
				</div>
			</div>

			<!-- Right: Visual collage -->
			<div class="relative" use:intersect={{ delay: 200 }}>
				<div class="reveal-right">
					<div class="grid grid-cols-2 gap-4">
						<!-- Main image placeholder -->
						<div class="col-span-2 aspect-[4/3] bg-cream/5 border border-cream/10 flex items-center justify-center relative overflow-hidden group">
							<div class="absolute inset-0 bg-gradient-to-br from-olive/10 to-crimson/5"></div>
							<div class="relative text-center">
								<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="text-cream/30 mx-auto mb-3">
									<circle cx="12" cy="8" r="4"/>
									<path d="M12 12v8M8 16l4 4 4-4"/>
								</svg>
								<span class="font-body text-cream/30 text-xs tracking-widest uppercase">Studio Workshop</span>
							</div>
							<div class="absolute inset-0 bg-olive/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
						</div>

						<!-- Small image 1 -->
						<div class="aspect-square bg-cream/5 border border-cream/10 flex items-center justify-center relative overflow-hidden group">
							<div class="absolute inset-0 bg-gradient-to-br from-crimson/10 to-transparent"></div>
							<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="text-cream/30 relative z-10">
								<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z"/>
							</svg>
						</div>

						<!-- Small image 2 -->
						<div class="aspect-square bg-cream/5 border border-cream/10 flex items-center justify-center relative overflow-hidden group">
							<div class="absolute inset-0 bg-gradient-to-tl from-olive/10 to-transparent"></div>
							<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="text-cream/30 relative z-10">
								<circle cx="12" cy="12" r="9"/>
								<circle cx="12" cy="12" r="3"/>
							</svg>
						</div>
					</div>

					<!-- Floating quote card -->
					<div class="absolute -bottom-6 -right-6 bg-crimson p-5 max-w-[200px] shadow-xl hidden lg:block">
						<p class="font-display text-cream italic text-sm leading-snug">
							"Every ring holds a lifetime of history."
						</p>
					</div>
				</div>
			</div>
		</div>

		<!-- Marquee strip -->
		<div class="mt-24 pt-12 border-t border-cream/5 overflow-hidden">
			<div class="flex gap-8 animate-marquee whitespace-nowrap">
				{#each Array(8) as _, i}
					<span class="font-display text-cream/8 text-6xl font-light italic flex-shrink-0">
						Silver Star Rings &nbsp; · &nbsp;
					</span>
				{/each}
			</div>
		</div>
	</div>
</section>
