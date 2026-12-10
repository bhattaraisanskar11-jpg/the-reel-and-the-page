import { SiteHeader } from '@/components/site-header'
import { FeaturedReview } from '@/components/featured-review'
import { ReviewGrid } from '@/components/review-grid'
import { Newsletter } from '@/components/newsletter'
import { SiteFooter } from '@/components/site-footer'
import { featuredReview, recentReviews, type Review } from '@/lib/reviews'
import { cms } from '@/lib/cms'
import { FilmShowcase } from '@/components/film-showcase'

export default async function HomePage() {
  const movies = await cms.getEntries('movies')
  const movieReviews: Review[] = movies
    .filter((movie) => movie.data.status === 'published')
    .map((movie) => ({
      id: `movie-${movie.slug}`,
      ...movie.data,
      category: 'movie',
      reviewer: { name: 'Editorial desk', avatar: '/placeholder-user.jpg' },
      readTime: '5 min read',
    }))

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <FeaturedReview review={featuredReview} />
        <FilmShowcase movies={movieReviews} />
        <ReviewGrid reviews={[...movieReviews, ...recentReviews]} />
        <Newsletter />
      </main>
      <SiteFooter />
    </div>
  )
}
