import { definePageMetaTags } from 'svelte-meta-tags';

export const load = () => {
	const pageTags = definePageMetaTags({
		title: 'Південний Буг',
		openGraph: {
			title: 'Південний Буг'
		}
	});

	return { ...pageTags };
};
