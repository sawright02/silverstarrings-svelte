<script>
	import { intersect, stagger } from '$lib/useIntersect.js';

	let formData = {
		name: '',
		email: '',
		ringSize: '',
		subject: 'order',
		message: ''
	};
	let submitted = false;
	let submitting = false;
	let errors = {};

	function validate() {
		errors = {};
		if (!formData.name.trim()) errors.name = 'Name is required';
		if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
			errors.email = 'Valid email is required';
		}
		if (!formData.message.trim()) errors.message = 'Message is required';
		return Object.keys(errors).length === 0;
	}

	async function handleSubmit(e) {
		e.preventDefault();
		if (!validate()) return;

		submitting = true;
		// Simulate submission (no real backend)
		await new Promise((r) => setTimeout(r, 1400));
		submitting = false;
		submitted = true;
	}

	const contactDetails = [
		{
			icon: `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>`,
			label: 'Studio',
			value: 'North Shore, Chattanooga, TN'
		},
		{
			icon: `<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>`,
			label: 'Email',
			value: 'hello@silverstarrings.com'
		},
		{
			icon: `<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>`,
			label: 'Instagram',
			value: '@silverstarrings'
		},
		{
			icon: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
			label: 'Response Time',
			value: 'Within 24 hours'
		}
	];
</script>

<section id="contact" class="relative py-28 lg:py-40 bg-bark-texture overflow-hidden grain-overlay">
	<!-- Decorative elements -->
	<div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-olive/20 to-transparent"></div>

	<div class="relative z-10 max-w-7xl mx-auto px-6">
		<!-- Header -->
		<div class="text-center mb-16" use:intersect>
			<div class="section-reveal">
				<span class="label-tag text-olive-muted mb-4 block">Get in Touch</span>
				<h2 class="font-display text-display-lg text-cream leading-tight mb-4">
					Let's Make<br /><em class="text-olive font-light">Your Ring</em>
				</h2>
				<p class="font-body text-cream/60 text-base max-w-md mx-auto leading-relaxed">
					Whether you're ordering a listed piece, commissioning a custom ring from your own spoon,
					or just have a question — we'd love to hear from you.
				</p>
			</div>
		</div>

		<div class="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
			<!-- Contact info -->
			<div class="lg:col-span-2" use:stagger={{ baseDelay: 100, stagger: 120 }}>
				<div class="space-y-6 mb-10">
					{#each contactDetails as detail}
						<div class="stagger-child flex items-start gap-4 group">
							<div class="w-10 h-10 border border-olive/25 flex items-center justify-center flex-shrink-0 group-hover:border-olive/50 transition-colors duration-300">
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-olive">
									{@html detail.icon}
								</svg>
							</div>
							<div>
								<div class="font-body text-xs tracking-widest uppercase text-cream/40 mb-0.5">{detail.label}</div>
								<div class="font-body text-cream/80 text-sm">{detail.value}</div>
							</div>
						</div>
					{/each}
				</div>

				<!-- Custom spoon note -->
				<div class="stagger-child bg-cream/5 border border-cream/10 p-6 mt-8">
					<div class="flex items-start gap-3 mb-3">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-crimson flex-shrink-0 mt-0.5">
							<path d="M12 2L14.09 8.26L20.69 8.26L15.5 12.14L17.59 18.4L12 14.52L6.41 18.4L8.5 12.14L3.31 8.26L9.91 8.26L12 2Z"/>
						</svg>
						<h4 class="font-display text-cream font-semibold">Bring Your Own Spoon</h4>
					</div>
					<p class="font-body text-cream/60 text-sm leading-relaxed">
						Have a family heirloom or vintage spoon you'd like transformed? Ship it to us and we'll
						create something uniquely yours. Custom commissions start at $95.
					</p>
				</div>
			</div>

			<!-- Contact form -->
			<div class="lg:col-span-3" use:intersect={{ delay: 200 }}>
				<div class="reveal-right">
					{#if submitted}
						<div class="bg-cream/5 border border-olive/30 p-12 text-center">
							<div class="w-16 h-16 rounded-full bg-olive/15 border border-olive/30 flex items-center justify-center mx-auto mb-6 animate-scale-in">
								<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="text-olive">
									<polyline points="20 6 9 17 4 12"/>
								</svg>
							</div>
							<h3 class="font-display text-cream text-2xl font-semibold mb-3">Message Sent!</h3>
							<p class="font-body text-cream/60 text-base leading-relaxed max-w-sm mx-auto">
								Thank you for reaching out. Stella will reply within 24 hours.
							</p>
						</div>
					{:else}
						<form on:submit={handleSubmit} class="space-y-5" novalidate>
							<!-- Name + Email -->
							<div class="grid sm:grid-cols-2 gap-5">
								<div>
									<label class="font-body text-xs tracking-widest uppercase text-cream/50 mb-2 block" for="name">
										Your Name *
									</label>
									<input
										id="name"
										type="text"
										bind:value={formData.name}
										class="w-full bg-cream/5 border {errors.name ? 'border-crimson/60' : 'border-cream/15'} text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-olive/60 transition-colors duration-200 placeholder:text-cream/20"
										placeholder="Your name"
									/>
									{#if errors.name}<p class="font-body text-crimson-muted text-xs mt-1.5">{errors.name}</p>{/if}
								</div>
								<div>
									<label class="font-body text-xs tracking-widest uppercase text-cream/50 mb-2 block" for="email">
										Email Address *
									</label>
									<input
										id="email"
										type="email"
										bind:value={formData.email}
										class="w-full bg-cream/5 border {errors.email ? 'border-crimson/60' : 'border-cream/15'} text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-olive/60 transition-colors duration-200 placeholder:text-cream/20"
										placeholder="you@example.com"
									/>
									{#if errors.email}<p class="font-body text-crimson-muted text-xs mt-1.5">{errors.email}</p>{/if}
								</div>
							</div>

							<!-- Subject + Ring size -->
							<div class="grid sm:grid-cols-2 gap-5">
								<div>
									<label class="font-body text-xs tracking-widest uppercase text-cream/50 mb-2 block" for="subject">
										Inquiry Type
									</label>
									<select
										id="subject"
										bind:value={formData.subject}
										class="w-full bg-cream/5 border border-cream/15 text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-olive/60 transition-colors duration-200 appearance-none cursor-pointer"
									>
										<option value="order" class="bg-bark text-cream">Order a Listed Ring</option>
										<option value="custom" class="bg-bark text-cream">Custom Commission</option>
										<option value="own-spoon" class="bg-bark text-cream">Send My Own Spoon</option>
										<option value="question" class="bg-bark text-cream">General Question</option>
									</select>
								</div>
								<div>
									<label class="font-body text-xs tracking-widest uppercase text-cream/50 mb-2 block" for="ringSize">
										Ring Size (optional)
									</label>
									<input
										id="ringSize"
										type="text"
										bind:value={formData.ringSize}
										class="w-full bg-cream/5 border border-cream/15 text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-olive/60 transition-colors duration-200 placeholder:text-cream/20"
										placeholder="e.g. 7, or 'unsure'"
									/>
								</div>
							</div>

							<!-- Message -->
							<div>
								<label class="font-body text-xs tracking-widest uppercase text-cream/50 mb-2 block" for="message">
									Message *
								</label>
								<textarea
									id="message"
									bind:value={formData.message}
									rows="5"
									class="w-full bg-cream/5 border {errors.message ? 'border-crimson/60' : 'border-cream/15'} text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-olive/60 transition-colors duration-200 resize-none placeholder:text-cream/20"
									placeholder="Tell us about the ring you're looking for, or any questions you have..."
								></textarea>
								{#if errors.message}<p class="font-body text-crimson-muted text-xs mt-1.5">{errors.message}</p>{/if}
							</div>

							<button
								type="submit"
								disabled={submitting}
								class="btn-primary w-full justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
							>
								{#if submitting}
									<svg class="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity="0.2"/>
										<path d="M21 12a9 9 0 00-9-9"/>
									</svg>
									Sending...
								{:else}
									<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
										<line x1="22" y1="2" x2="11" y2="13"/>
										<polygon points="22 2 15 22 11 13 2 9 22 2"/>
									</svg>
									Send Message
								{/if}
							</button>
						</form>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
