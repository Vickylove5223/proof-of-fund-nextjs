import { getPostBySlug, getPostSlugs, markdownToHtml, getAllPosts } from '../../lib/markdown';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PostCard from '../components/PostCard';
import WhatsAppIcon from '../components/WhatsAppIcon';
import PostIntroCTA from '../components/PostIntroCTA';
import PostOutroCTA from '../components/PostOutroCTA';
import PostTestimonial from '../components/PostTestimonial';
import { getTestimonialsForSlug } from '../../lib/testimonials';

export async function generateStaticParams() {
  const pages = getPostSlugs('pages');
  const posts = getPostSlugs('posts');
  return [...pages, ...posts].map((file) => ({
    slug: file.replace(/\.md$/, ''),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const page = getPostBySlug(slug, 'pages');
    const title = page.meta.seo_title || page.meta.title;
    const description = page.meta.description || `Information about ${page.meta.title}`;
    const canonical = page.meta.canonical || `/${slug}`;
    return {
      title,
      description,
      alternates: { canonical },
      openGraph: {
        title,
        description,
        url: canonical,
        type: 'website',
        images: page.meta.image ? [{ url: page.meta.image }] : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: page.meta.image ? [page.meta.image] : undefined,
      },
    };
  } catch (e) {
    try {
      const post = getPostBySlug(slug, 'posts');
      const title = post.meta.seo_title || post.meta.title;
      const description = post.meta.description || `Read about ${post.meta.title}`;
      const canonical = post.meta.canonical || `/${slug}`;
      return {
        title,
        description,
        alternates: { canonical },
        openGraph: {
          title,
          description,
          url: canonical,
          type: 'article',
          images: post.meta.image ? [{ url: post.meta.image }] : undefined,
        },
        twitter: {
          card: 'summary_large_image',
          title,
          description,
          images: post.meta.image ? [post.meta.image] : undefined,
        },
      };
    } catch (e2) {
      return { title: 'Page Not Found' };
    }
  }
}

function PageView({ page, contentHtml }: { page: any; contentHtml: string }) {
  return (
    <div className="bg-[#EEE9FD] min-h-screen">
      <section className="bg-[#EEE9FD] text-[#120E00] pt-8 md:pt-12 pb-4 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl font-medium tracking-tight leading-[1.05] text-[#120E00] max-w-4xl">
            {page.meta.title}
          </h1>
        </div>
      </section>

      <article className="max-w-[75rem] mx-auto px-6 pt-8 pb-20">
        <div
          className="prose prose-slate prose-lg max-w-none text-slate-800 prose-p:leading-relaxed prose-p:mb-6 prose-headings:mt-12 prose-headings:mb-6 prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-[#120E00] prose-a:text-[#2E1499] prose-strong:text-[#120E00] prose-li:mb-2 [&_li::marker]:text-[#2E1499] prose-img:w-full prose-img:rounded-3xl prose-img:object-cover prose-blockquote:bg-[#2E1499]/5 prose-blockquote:border-l-4 prose-blockquote:border-[#2E1499] prose-blockquote:not-italic prose-blockquote:font-normal prose-blockquote:rounded-r-xl prose-blockquote:py-4 prose-blockquote:px-6"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </article>
    </div>
  );
}

// Splits post HTML at safe top-level block-level boundaries into `parts` roughly equal
// chunks, so CTAs and testimonials can be interleaved through the article
// instead of only ever appearing after all the content.
function splitContentIntoChunks(html: string, parts: number): string[] {
  if (parts <= 1) return [html];

  const containerTags = new Set(['ul', 'ol', 'blockquote', 'table']);
  const tagRe = /<(\/?)(ul|ol|blockquote|table|p|h2|h3|h4)\b[^>]*>/gi;
  const positions: number[] = [];
  let depth = 0;
  let m;
  while ((m = tagRe.exec(html))) {
    const isClose = m[1] === '/';
    const tag = m[2].toLowerCase();
    if (containerTags.has(tag)) {
      if (isClose) {
        depth = Math.max(0, depth - 1);
        if (depth === 0) {
          positions.push(m.index + m[0].length);
        }
      } else if (!m[0].endsWith('/>')) {
        depth++;
      }
    } else if (isClose && depth === 0) {
      positions.push(m.index + m[0].length);
    }
  }
  if (positions.length === 0) {
    return [html, ...Array(parts - 1).fill('')];
  }

  const cuts: number[] = [];
  for (let i = 1; i < parts; i++) {
    const target = (html.length * i) / parts;
    let best = -1;
    let bestDist = Infinity;
    for (const pos of positions) {
      if (cuts.length > 0 && pos <= cuts[cuts.length - 1]) continue;
      const dist = Math.abs(pos - target);
      if (dist < bestDist) {
        bestDist = dist;
        best = pos;
      }
    }
    if (best !== -1) cuts.push(best);
  }

  const chunks: string[] = [];
  let prev = 0;
  for (const cut of cuts) {
    chunks.push(html.slice(prev, cut));
    prev = cut;
  }
  chunks.push(html.slice(prev));
  while (chunks.length < parts) chunks.push('');
  return chunks;
}

const PROSE_CLASSES =
  'prose prose-slate prose-lg md:text-[23px] max-w-none text-slate-800 prose-p:leading-relaxed prose-p:mb-6 prose-headings:mt-12 prose-headings:mb-6 prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-[#120E00] prose-a:text-[#2E1499] prose-strong:text-[#120E00] prose-li:mb-2 [&_li::marker]:text-[#2E1499] prose-img:w-full prose-img:rounded-3xl prose-img:object-cover prose-blockquote:bg-[#2E1499]/5 prose-blockquote:border-l-4 prose-blockquote:border-[#2E1499] prose-blockquote:not-italic prose-blockquote:font-normal prose-blockquote:rounded-r-xl prose-blockquote:py-4 prose-blockquote:px-6';

function PostView({ post, contentHtml, relatedPosts }: { post: any; contentHtml: string; relatedPosts: any[] }) {
  const chunks = splitContentIntoChunks(contentHtml, 4);
  const postTestimonials = getTestimonialsForSlug(post.slug, 3);
  const displayDate = post.meta.date ? new Date(post.meta.date) : new Date('2026-12-04T00:00:00.000Z');
  const isoDate = Number.isNaN(displayDate.getTime()) ? '2026-12-04T00:00:00.000Z' : displayDate.toISOString();
  const formattedDate = Number.isNaN(displayDate.getTime())
    ? 'December 2026'
    : displayDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.meta.title,
    description: post.meta.description || post.meta.title,
    image: post.meta.image ? [`https://proofoffund.com.ng${post.meta.image}`] : undefined,
    author: { '@type': 'Person', name: 'Victoria Ajetomobi' },
    publisher: {
      '@type': 'Organization',
      name: 'POF NG by Clearato Global',
      alternateName: ['POF NG', 'Clearato Global'],
      logo: { '@type': 'ImageObject', url: 'https://proofoffund.com.ng/logo.png' },
    },
    datePublished: isoDate,
    dateModified: isoDate,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://proofoffund.com.ng${post.meta.canonical || `/${post.slug}`}` },
  };
  return (
    <div className="bg-[#EEE9FD] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-[#EEE9FD] text-[#120E00] pt-8 md:pt-12 pb-4 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl font-medium tracking-tight leading-[1.05] text-[#120E00] max-w-5xl mb-8">
            {post.meta.title}
          </h1>
          <div className="flex items-center gap-4 text-[#120E00]/70 font-medium text-sm">
            <div className="flex items-center gap-2">
              <Image src="/victoria-avatar.jpg" alt="Victoria Ajetomobi" width={32} height={32} className="w-8 h-8 rounded-full object-cover shadow-sm border border-[#120E00]/20" />
              <span>By Victoria Ajetomobi</span>
            </div>
            <span>•</span>
            <time dateTime={isoDate}>
              Last Updated {formattedDate}
            </time>
          </div>
        </div>
      </section>

      <article className="max-w-[75rem] mx-auto px-6 pt-8 pb-16">
        {post.meta.image && (
          <div className="relative w-full h-[220px] sm:h-[320px] md:h-[420px] rounded-3xl overflow-hidden mb-10">
            <Image src={post.meta.image} alt={post.meta.title} fill priority sizes="(min-width: 1200px) 1152px, 100vw" className="object-cover" />
          </div>
        )}

        <PostIntroCTA />

        <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: chunks[0] }} />

        {postTestimonials[0] && <PostTestimonial testimonial={postTestimonials[0]} />}

        {chunks[1] && (
          <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: chunks[1] }} />
        )}

        <PostOutroCTA />

        {chunks[2] && (
          <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: chunks[2] }} />
        )}

        {postTestimonials[1] && <PostTestimonial testimonial={postTestimonials[1]} />}

        {chunks[3] && (
          <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: chunks[3] }} />
        )}

        {postTestimonials[2] && <PostTestimonial testimonial={postTestimonials[2]} />}

        <div className="mt-16 bg-[#2E1499] text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6">
          <Image src="/victoria-avatar.jpg" alt="Victoria Ajetomobi" width={96} height={96} className="w-24 h-24 rounded-full object-cover" />
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-medium tracking-tight text-white mb-2">Victoria Ajetomobi</h3>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-5">
              Victoria is an expert study abroad and visa consultant with years of experience helping Nigerian students and professionals navigate complex proof of funds requirements.
            </p>
            <a href="https://wa.me/2348103669924" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 bg-white hover:bg-[#EEE9FD] text-[#120E00] px-7 py-3 rounded-full font-medium text-base transition-colors">
              <WhatsAppIcon className="w-5 h-5" />Chat with Victoria
            </a>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="border-t border-[#120E00]/10 py-20">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.05] text-[#120E00] mb-12 text-center">More insights &amp; <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">updates</span></h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8">
              {relatedPosts.map((rp) => (
                <PostCard key={rp.slug} slug={rp.slug} title={rp.meta.title} image={rp.meta.image} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    const page = getPostBySlug(slug, 'pages');
    const contentHtml = await markdownToHtml(page.content || '');
    return <PageView page={page} contentHtml={contentHtml} />;
  } catch (e) {
    // not a page - fall through to try posts
  }

  try {
    const post = getPostBySlug(slug, 'posts');
    const contentHtml = await markdownToHtml(post.content || '');
    const allPosts = getAllPosts('posts');
    const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 3);
    return <PostView post={post} contentHtml={contentHtml} relatedPosts={relatedPosts} />;
  } catch (e) {
    notFound();
  }
}
