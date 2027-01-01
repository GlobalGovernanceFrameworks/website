import { error } from '@sveltejs/kit';
import { questionIds } from '$lib/content/questions/catalog.js';

export const prerender = true;
export const entries = () => questionIds.map(slug => ({ slug }));

export function load({ params }) {
  if (!questionIds.includes(params.slug)) error(404, 'Question not found');
  return { slug: params.slug };
}
