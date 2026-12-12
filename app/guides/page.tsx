import { getAllPosts } from '../../lib/markdown';
import BlogListClient from './BlogListClient';

export const metadata = {
  title: 'Insights & Updates',
  description: 'Read the latest guides and tips on obtaining Proof of Funds from POF NG by Clearato Global for your visa applications.',
  alternates: {
    canonical: '/guides',
  },
};

export default function BlogList() {
  const posts = getAllPosts('posts');

  // Strip heavy content - only send lightweight metadata to the client
  const lightPosts = posts.map(({ slug, meta }) => ({
    slug,
    meta: {
      title: meta.title || '',
      excerpt: meta.description || meta.excerpt || '',
      image: meta.image || '',
      date: meta.date || '',
    },
  }));

  return (
    <div className="min-h-screen bg-[#EEE9FD] pb-24">
      {/* Header Section */}
      <div className="bg-[#EEE9FD] text-[#120E00] pt-8 md:pt-12 pb-4 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-[1.05] text-[#120E00] max-w-4xl">Insights &amp; <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">Updates</span></h1>
          <p className="mt-8 text-base md:text-lg text-[#120E00]/80 max-w-xl md:max-w-3xl leading-relaxed">
            Get the latest proof of funds guides and updates as we publish them.
          </p>
        </div>
      </div>

      {/* Blog Grid Section */}
      <BlogListClient posts={lightPosts} />


    </div>
  );
}
