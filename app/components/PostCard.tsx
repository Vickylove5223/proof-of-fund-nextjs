import Link from 'next/link';
import Image from 'next/image';

type PostCardProps = {
  slug: string;
  title: string;
  image?: string;
};

// Mobile: image left, text right. Desktop: image on top, text below.
export default function PostCard({ slug, title, image }: PostCardProps) {
  return (
    <article className="group relative flex sm:block gap-4 items-start text-left">
      <div className="w-28 sm:w-full shrink-0 aspect-square sm:aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-white relative">
        {image && (
          <Image src={image} alt={title} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 33vw, 112px" className="object-cover group-hover:scale-[1.03] transition-transform duration-500" />
        )}
      </div>
      <div className="min-w-0 sm:mt-5">
        <h2 className="text-lg sm:text-2xl font-medium tracking-tight leading-snug text-[#120E00]">
          <Link href={`/${slug}`} className="after:absolute after:inset-0 group-hover:text-[#2E1499] transition-colors">
            {title}
          </Link>
        </h2>
      </div>
    </article>
  );
}
