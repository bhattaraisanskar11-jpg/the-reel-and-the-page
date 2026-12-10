import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MovieDetail } from '@/components/movie-detail'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { cms } from '@/lib/cms'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const movie = await cms.getEntry('movies', (await params).slug)
  if (!movie || movie.data.status !== 'published') return { title: 'Film not found' }
  return { title: `${movie.data.title} | The Reel & The Page`, description: movie.data.excerpt }
}

export default async function MoviePage({ params }: Props) {
  const { slug } = await params
  const movie = await cms.getEntry('movies', slug)
  if (!movie || movie.data.status !== 'published') notFound()
  const related = (await cms.getEntries('movies')).filter((entry) => entry.data.status === 'published' && entry.slug !== slug).slice(0, 4)
  return <div className="flex min-h-dvh flex-col"><SiteHeader /><MovieDetail movie={movie.data} related={related} /><SiteFooter /></div>
}
