<script>
	import { intersect, stagger } from '$lib/useIntersect.js';
	import { onMount } from 'svelte';

	let activeIndex = 0;
	let autoplayInterval;

	const testimonials = [
		{
			quote:
				"I've never received so many compliments on a piece of jewelry. The engraving from the original spoon is still visible on the inside — it says 'M.E.P. 1947'. I love knowing my ring has a history.",
			author: 'Rachel T.',
			location: 'Nashville, TN',
			ring: 'The Tennessee Rose',
			stars: 5
		},
		{
			quote:
				"Stella worked with me for weeks to find the perfect spoon for my custom order. The ring fits like it was literally made for me — because it was. Absolutely irreplaceable.",
			author: 'James M.',
			location: 'Chattanooga, TN',
			ring: 'Custom Commission',
			stars: 5
		},
		{
			quote:
				"I bought one as a gift and ended up ordering three more for myself. The craftsmanship is extraordinary. You can feel the weight of real silver and real care in every piece.",
			author: 'Priya K.',
			location: 'Atlanta, GA',
			ring: 'Vine & Leaf',
			stars: 5
		},
		{
			quote:
				"My grandmother's silverware set was gathering dust in a box. Stella transformed three of her spoons into rings for me, my mom, and my sister. We each wear a piece of her every day.",
			author: 'Dana L.',
			location: 'Knoxville, TN',
			ring: 'Custom Family Set',
			stars: 5
		}
	];

	onMount(() => {
		autoplayInterval = setInterval(() => {
			activeIndex = (activeIndex + 1) % testimonials.length;
		}, 5000);
		return () => clearInterval(autoplayInterval);
	});

	function goTo(i) {
		activeIndex = i;
		clearInterval(autoplayInterval);
		autoplayInterval = setInterval(() => {
			activeIndex = (activeIndex + 1) % testimonials.length;
		}, 5000);
	}
</script>

<section id="testimonials" class="relative py-28 lg:py-40 bg-texture overflow-hidden">
	<!-- Decorative background ring -->
	<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-olive/5 pointer-events-none"></div>
	<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-crimson/4 pointer-events-none"></div>

	<div class="relative z-10 max-w-7xl mx-auto px-6">
		<!-- Header -->
		<div class="text-center mb-16" use:intersect>
			<div class="section-reveal">
				<span class="label-tag mb-4 block">What People Say</span>
				<h2 class="font-display text-display-lg text-bark leading-tight mb-2">
					Stories Worth<br /><em class="text-olive font-light">Wearing</em>
				</h2>
			</div>
		</div>

		<!-- Featured testimonial carousel -->
		<div class="max-w-3xl mx-auto mb-16" use:intersect={{ delay: 150 }}>
			<div class="section-reveal">
				<div class="relative bg-cream-dark border border-olive/10 p-10 lg:p-14 overflow-hidden">
					<!-- Decorative quote mark -->
					<div class="absolute top-6 left-8 font-display text-9xl text-olive/10 leading-none select-none pointer-events-none">"</div>

					<!-- Stars -->
					<div class="flex gap-1 mb-6">
						{#each Array(5) as _}
							<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="text-crimson">
								<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z"/>
							</svg>
						{/each}
					</div>

					<!-- Quote text with transition -->
					<div class="relative min-h-[120px]">
						{#each testimonials as t, i}
							<blockquote
								class="absolute inset-0 transition-all duration-700 {i === activeIndex
									? 'opacity-100 translate-y-0'
									: i < activeIndex
									? 'opacity-0 -translate-y-4'
									: 'opacity-0 translate-y-4'}"
							>
								<p class="font-display text-bark text-lg lg:text-xl italic leading-relaxed relative z-10">
									"{t.quote}"
								</p>
							</blockquote>
						{/each}
					</div>

					<!-- Author -->
					<div class="mt-10 pt-6 border-t border-olive/10 flex items-center justify-between flex-wrap gap-4">
						<div class="flex items-center gap-4">
							<div class="w-10 h-10 rounded-full bg-olive/15 border border-olive/20 flex items-center justify-center">
								<span class="font-display text-olive font-semibold text-sm">
									{testimonials[activeIndex].author.charAt(0)}
								</span>
							</div>
							<div>
								<div class="font-body text-bark font-medium text-sm">{testimonials[activeIndex].author}</div>
								<div class="font-body text-bark-muted text-xs tracking-wide">{testimonials[activeIndex].location}</div>
							</div>
						</div>
						<div class="font-body text-olive text-xs tracking-widest uppercase border border-olive/20 px-3 py-1.5">
							{testimonials[activeIndex].ring}
						</div>
					</div>

					<!-- Navigation dots -->
					<div class="flex items-center gap-2 mt-6">
						{#each testimonials as _, i}
							<button
								on:click={() => goTo(i)}
								class="h-1.5 rounded-full transition-all duration-300 {i === activeIndex
									? 'w-8 bg-olive'
									: 'w-2 bg-olive/25 hover:bg-olive/50'}"
								aria-label="Go to testimonial {i + 1}"
							></button>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<!-- Mini testimonial grid -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-4" use:stagger={{ baseDelay: 100, stagger: 120 }}>
			{#each [
				{ text: "My ring arrived beautifully packaged. The wax seal on the box was a lovely touch.", author: "M. Chen", loc: "Chattanooga" },
				{ text: "Fast shipping, even faster responses. Stella answered my questions within the hour.", author: "T. Brooks", loc: "Memphis, TN" },
				{ text: "The patina on mine is just perfect. It looks antique but feels brand new.", author: "S. Okafor", loc: "Birmingham, AL" }
			] as mini}
				<div class="stagger-child bg-cream-dark border border-olive/10 p-6 hover:border-olive/25 transition-colors duration-300">
					<div class="flex gap-1 mb-3">
						{#each Array(5) as _}
							<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" class="text-crimson/80">
								<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z"/>
							</svg>
						{/each}
					</div>
					<p class="font-body text-bark-muted text-sm leading-relaxed mb-4 italic">"{mini.text}"</p>
					<div class="font-body text-bark text-xs font-medium">{mini.author} <span class="text-bark-muted font-normal">· {mini.loc}</span></div>
				</div>
			{/each}
		</div>
	</div>
</section>
