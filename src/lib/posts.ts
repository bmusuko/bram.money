import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export interface MonthGroup {
  label: string; // "November 2026" when the year changes, otherwise "October"
  posts: Post[];
}

// Group posts by month; show the year only on the first month of each year.
export function groupByMonth(posts: Post[]): MonthGroup[] {
  const groups: MonthGroup[] = [];
  let lastKey = '';
  let lastYear = -1;
  for (const post of posts) {
    const d = post.data.date;
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth();
    const key = `${y}-${m}`;
    if (key !== lastKey) {
      groups.push({ label: y !== lastYear ? `${MONTHS[m]} ${y}` : MONTHS[m], posts: [] });
      lastKey = key;
      lastYear = y;
    }
    groups[groups.length - 1].posts.push(post);
  }
  return groups;
}

export function formatDate(d: Date): string {
  return `${ordinal(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
