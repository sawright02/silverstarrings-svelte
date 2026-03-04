/**
 * Svelte action for scroll-triggered reveal animations
 * @param {HTMLElement} node
 * @param {{ threshold?: number, delay?: number, rootMargin?: string }} options
 */
export function intersect(node, options = {}) {
	const { threshold = 0.15, delay = 0, rootMargin = '0px 0px -60px 0px' } = options;

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					setTimeout(() => {
						entry.target.classList.add('visible');
					}, delay);
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold, rootMargin }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}

/**
 * Svelte action for staggered children reveal
 * @param {HTMLElement} node
 * @param {{ baseDelay?: number, stagger?: number }} options
 */
export function stagger(node, options = {}) {
	const { baseDelay = 0, stagger: staggerMs = 120 } = options;

	const children = Array.from(node.querySelectorAll('.stagger-child'));

	const observer = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					children.forEach((child, i) => {
						setTimeout(() => {
							child.classList.add('visible');
						}, baseDelay + i * staggerMs);
					});
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
	);

	observer.observe(node);

	return {
		destroy() {
			observer.disconnect();
		}
	};
}
