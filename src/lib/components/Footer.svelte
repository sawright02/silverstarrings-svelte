<script>
	import { intersect } from '$lib/useIntersect.js';

	const year = new Date().getFullYear();

	function smoothScroll(e, href) {
		e.preventDefault();
		const target = document.querySelector(href);
		if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
</script>

<footer class="relative bg-bark overflow-hidden">
	<!-- Top ornamental border -->
	<div class="h-px bg-gradient-to-r from-transparent via-olive/30 to-transparent"></div>

	<div class="max-w-7xl mx-auto px-6 py-16 lg:py-20" use:intersect>
		<div class="section-reveal">
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
				<!-- Brand column -->
				<div class="lg:col-span-2">
					<div class="flex items-center gap-3 mb-5">
						<img src="/logo.png" alt="Silver Star Rings" class="w-12 h-12 object-contain opacity-90" />
						<div>
							<div class="font-display text-cream font-semibold text-xl leading-none">Silver Star Rings</div>
							<div class="font-body text-olive-muted text-[10px] tracking-[0.3em] uppercase mt-1">Est. 2026 · Chattanooga, TN</div>
						</div>
					</div>
					<p class="font-body text-cream/50 text-sm leading-relaxed max-w-xs mb-6">
						Handcrafted sterling silver rings made from vintage spoons, one at a time, in the heart
						of Chattanooga, Tennessee.
					</p>
					<!-- Social links -->
					<div class="flex items-center gap-3">
						{#each [
							{ label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z' },
							{ label: 'Pinterest', path: 'M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z' }
						] as social}
							<a
								href="https://{social.label.toLowerCase()}.com"
								target="_blank"
								rel="noopener noreferrer"
								class="w-9 h-9 border border-cream/10 flex items-center justify-center hover:border-olive/40 hover:bg-olive/10 transition-all duration-300"
								aria-label={social.label}
							>
								<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="text-cream/50 hover:text-cream transition-colors">
									<path d={social.path}/>
								</svg>
							</a>
						{/each}
					</div>
				</div>

				<!-- Shop links -->
				<div>
					<h4 class="font-body text-xs tracking-[0.3em] uppercase text-olive-muted mb-5">Shop</h4>
					<ul class="space-y-3">
						{#each [
							['#collection', 'All Rings'],
							['#collection', 'Bestsellers'],
							['#contact', 'Custom Orders'],
							['#contact', 'Bring Your Spoon'],
							['#contact', 'Gift Cards']
						] as [href, label]}
							<li>
								<a
									{href}
									on:click={(e) => smoothScroll(e, href)}
									class="font-body text-sm text-cream/50 hover:text-cream/80 transition-colors duration-200"
								>
									{label}
								</a>
							</li>
						{/each}
					</ul>
				</div>

				<!-- Info links -->
				<div>
					<h4 class="font-body text-xs tracking-[0.3em] uppercase text-olive-muted mb-5">Info</h4>
					<ul class="space-y-3">
						{#each [
							['#story', 'Our Story'],
							['#process', 'The Process'],
							['#testimonials', 'Reviews'],
							['#contact', 'Sizing Guide'],
							['#contact', 'Shipping & Returns']
						] as [href, label]}
							<li>
								<a
									{href}
									on:click={(e) => smoothScroll(e, href)}
									class="font-body text-sm text-cream/50 hover:text-cream/80 transition-colors duration-200"
								>
									{label}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			</div>

			<!-- Bottom bar -->
			<div class="pt-8 border-t border-cream/8 flex flex-col sm:flex-row items-center justify-between gap-4">
				<p class="font-body text-cream/30 text-xs tracking-wide">
					© {year} Silver Star Rings. Handmade in Chattanooga, TN.
				</p>
				<div class="flex items-center gap-6">
					{#each ['Privacy Policy', 'Terms of Service', 'Care Guide'] as link}
						<a href="#contact" on:click={(e) => smoothScroll(e, '#contact')} class="font-body text-cream/30 text-xs hover:text-cream/60 transition-colors duration-200">
							{link}
						</a>
					{/each}
				</div>
			</div>

			<!-- Back to top -->
			<div class="text-center mt-8">
				<button
					on:click={(e) => smoothScroll(e, '#hero')}
					class="inline-flex flex-col items-center gap-2 text-cream/20 hover:text-olive/60 transition-colors duration-300 group"
					aria-label="Back to top"
				>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="transition-transform duration-300 group-hover:-translate-y-1">
						<path d="M12 19V5M5 12l7-7 7 7"/>
					</svg>
					<span class="font-body text-[10px] tracking-[0.3em] uppercase">Back to Top</span>
				</button>
			</div>
		</div>
	</div>
</footer>
