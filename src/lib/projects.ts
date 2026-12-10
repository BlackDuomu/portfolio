import { getCollection } from 'astro:content';

export async function allProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}
