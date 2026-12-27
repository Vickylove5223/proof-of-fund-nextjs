"use client";

import { useState, useMemo } from 'react';
import PostCard from '../components/PostCard';
import { Search } from 'lucide-react';

export default function BlogListClient({ posts }: { posts: any[] }) {
  const [visibleCount, setVisibleCount] = useState(30);
  const [searchQuery, setSearchQuery] = useState("");
  const postsPerPage = 30;

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const titleMatch = post.meta.title?.toLowerCase().includes(searchQuery.toLowerCase());
      const excerptMatch = post.meta.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSearch = !searchQuery || titleMatch || excerptMatch;

      return matchesSearch;
    });
  }, [posts, searchQuery]);

  const hasMore = visibleCount < filteredPosts.length;

  const loadMore = () => {
    setVisibleCount((count) => count + postsPerPage);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(postsPerPage);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 pt-8">
      
      {/* Filters Section */}
      <div className="mb-12">
        <div className="relative max-w-xl">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="text-[#120E00]/40" size={20} />
          </div>
          <input
            type="text"
            placeholder="Search proof of funds guides..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-12 pr-6 py-4 rounded-full border border-[#E7E1FB] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2E1499] transition-all bg-white text-[#120E00] text-lg placeholder:text-[#120E00]/40"
          />
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-[#E7E1FB]">
          <h3 className="text-2xl font-medium text-[#120E00] mb-2">No posts found</h3>
          <p className="text-[#120E00]/65">Try a different search.</p>
          <button 
            onClick={() => { setSearchQuery(""); }}
            className="mt-6 px-6 py-3 bg-[#2E1499] text-white font-medium rounded-full hover:bg-[#1a0a57] transition-colors"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-8 sm:gap-y-14 min-h-[400px]">
          {/* Every card stays in the HTML so crawlers can follow all links;
              cards past the current page are only hidden. */}
          {filteredPosts.map((post, index) => (
            <div key={post.slug} className={index < visibleCount ? undefined : 'hidden'}>
              <PostCard slug={post.slug} title={post.meta.title} image={post.meta.image} />
            </div>
          ))}
        </div>
      )}
      
      {hasMore && (
        <div className="flex justify-center mt-20">
          <button
            onClick={loadMore}
            className="px-8 py-4 bg-[#120E00] hover:bg-black text-white font-medium rounded-full text-base transition-colors"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
