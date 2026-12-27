import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export function getPostSlugs(type: 'posts' | 'pages') {
  return fs.readdirSync(path.join(contentDirectory, type)).filter(file => file.endsWith('.md') && file !== '.md');
}

export function getPostBySlug(slug: string, type: 'posts' | 'pages') {
  const realSlug = slug.replace(/\.md$/, '');
  const fullPath = path.join(contentDirectory, type, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  return { slug: realSlug, meta: data, content };
}

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(remarkGfm).use(html).process(markdown);
  // Lazy-load and async-decode images inside post bodies
  return result.toString().replace(/<img(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"');
}

export function getAllPosts(type: 'posts' | 'pages') {
  const slugs = getPostSlugs(type);
  const posts = slugs
    .map((slug) => getPostBySlug(slug, type))
    .sort((post1, post2) => (post1.meta.date > post2.meta.date ? -1 : 1));
  return posts;
}

// Posts that are their own canonical. Posts that point their canonical at another
// article are left out of listings, so internal links only go to indexable URLs.
export function getListedPosts() {
  return getAllPosts('posts').filter((post) => !post.meta.canonical);
}

// Words that appear in most slugs and so say nothing about the topic.
const COMMON_SLUG_WORDS = new Set(
  'proof of funds fund pof for from in nigeria nigerians nigerian to the a and visa how your i can use 2026 guide complete requirements'.split(' ')
);

function topicWords(slug: string) {
  return new Set(slug.split('-').filter((word) => !COMMON_SLUG_WORDS.has(word)));
}

// Three posts on the same topic, plus the next three in slug order. The second
// group guarantees every listed post is linked from at least three other posts.
export function getRelatedPosts(slug: string) {
  const posts = getListedPosts().sort((a, b) => a.slug.localeCompare(b.slug));
  const words = topicWords(slug);
  const score = (other: string) => [...topicWords(other)].filter((word) => words.has(word)).length;

  const start = posts.findIndex((post) => post.slug > slug);
  const ring = [...posts.slice(start < 0 ? 0 : start), ...posts.slice(0, start < 0 ? 0 : start)]
    .filter((post) => post.slug !== slug);
  const next = ring.slice(0, 3);
  const similar = ring
    .slice(3)
    .filter((post) => score(post.slug) > 0)
    .sort((a, b) => score(b.slug) - score(a.slug))
    .slice(0, 3);
  const filler = ring.slice(3).filter((post) => !similar.includes(post));

  return [...similar, ...next, ...filler].slice(0, 6);
}
