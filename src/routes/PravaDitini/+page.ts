import { definePageMetaTags } from 'svelte-meta-tags';

export const load = () => {
	const pageTags = definePageMetaTags({
		title: 'Права Дитини',
		openGraph: {
			title: 'Права Дитини'
		}
	});

	return { ...pageTags };
};
