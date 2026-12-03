// Lapisan data. Dibuat async agar mudah diganti ke REST API / WordPress JSON nanti.
import posts from '../data/posts.json';
import guru from '../data/guru.json';
import agenda from '../data/agenda.json';
import pages from '../data/pages.json';
import { SITE, CATEGORY_LABEL, TAG_LABEL } from '../data/site';

const wait = (v) => Promise.resolve(v);
const byDateDesc = (a, b) => new Date(b.date) - new Date(a.date);

export const getPosts = () => wait([...posts]);
export const getLatestPosts = (n = 6) => wait(posts.slice(0, n));
export const getHeroPosts = () => wait(posts.filter((p) => p.category.slug === 'pengumuman').slice(0, 4));
export const getPost = (slug) => wait(posts.find((p) => p.slug === slug) || null);

export const getPostsByCategory = (slug) =>
  wait(slug === 'artikel' || !slug ? [...posts] : posts.filter((p) => p.category.slug === slug));
export const getPostsByTag = (slug) => wait(posts.filter((p) => p.tags.some((t) => t.slug === slug)));
export const getCategoryLabel = (slug) => CATEGORY_LABEL[slug] || slug;
export const getTagLabel = (slug) => TAG_LABEL[slug] || slug;

export const paginate = (items, page = 1, perPage = SITE.postsPerPage) => ({
  items: items.slice(0, page * perPage), // akumulatif (untuk "Load More")
  pageItems: items.slice((page - 1) * perPage, page * perPage),
  totalPages: Math.max(1, Math.ceil(items.length / perPage)),
  page,
});

export const getGuruList = () => wait([...guru]);
export const getGuru = (slug) => wait(guru.find((g) => g.slug === slug) || null);
export const getAgendaList = () => wait([...agenda]);
export const getAgenda = (slug) => wait(agenda.find((a) => a.slug === slug) || null);
export const getPage = (key) => wait(pages[key] || null);

// Pencarian sederhana (judul + ringkasan)
export const searchPosts = (q) => {
  const s = q.trim().toLowerCase();
  return wait(s ? posts.filter((p) => (p.title + ' ' + p.excerpt).toLowerCase().includes(s)) : []);
};

// Sinkron (dipakai komponen kecil yang tak perlu loading)
export const sync = { posts, guru, agenda, pages };
