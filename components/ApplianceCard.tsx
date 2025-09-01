import CoverImage from 'components/CoverImage'
import type { Appliance } from 'lib/sanity.queries'
import Link from 'next/link'

export default function ApplianceCard({
  title,
  coverImage,
  excerpt,
  slug,
}: Omit<Appliance, '_id'>) {
  return (
    <div>
      <div className="mb-5">
        <CoverImage
          slug={slug}
          title={title}
          image={coverImage}
          priority={false}
        />
      </div>
      <h3 className="mb-3 text-3xl leading-snug text-balance">
        <Link href={`/appliances/${slug}`} className="hover:underline">
          {title}
        </Link>
      </h3>
      {excerpt && (
        <p className="mb-4 text-lg leading-relaxed text-pretty">{excerpt}</p>
      )}
    </div>
  )
}
