<script>
	import Navigation from '$lib/components/Navigation.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Story from '$lib/components/Story.svelte';
	import Process from '$lib/components/Process.svelte';
	import Collection from '$lib/components/Collection.svelte';
	import Testimonials from '$lib/components/Testimonials.svelte';
	import Contact from '$lib/components/Contact.svelte';
	import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
	<title>Silver Star Rings — Handcrafted Sterling Silver Spoon Rings · Chattanooga, TN</title>
	<meta name="description" content="Every ring has a story. Handcrafted sterling silver spoon rings made one at a time in Chattanooga, TN. Custom orders welcome." />
	<meta property="og:title" content="Silver Star Rings" />
	<meta property="og:description" content="Handcrafted sterling silver spoon rings from Chattanooga, TN." />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<Navigation />
<main>
	<Hero />
	<Story />
	<Process />
	<Collection />
	<Testimonials />
	<Contact />
</main>
<Footer />
