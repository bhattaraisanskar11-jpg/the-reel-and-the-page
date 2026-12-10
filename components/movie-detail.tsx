import Image from 'next/image'
import { ArrowLeft, ArrowRight, ExternalLink, Film, Tv } from 'lucide-react'
import { StarRating } from '@/components/star-rating'

type Movie = {
  title: string
  creator: string
  year: number
  rating: number
  excerpt: string
  coverImage: string
  backdropImage?: string
  cast?: { actor: string; character: string }[]
}

type RelatedMovie = { slug: string; data: Movie }

export function MovieDetail({ movie, related }: { movie: Movie; related: RelatedMovie[] }) {
  const watchUrl = `https://www.justwatch.com/us/search?q=${encodeURIComponent(movie.title)}`
  const imdbSearchUrl = `https://www.imdb.com/find/?q=${encodeURIComponent(`${movie.title} ${movie.year}`)}&s=tt`

  return (
    <main>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16">
          <a href="/#movies" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="size-4" /> Back to films</a>
          <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-center md:gap-14">
            <div className="reel-reveal relative mx-auto w-full max-w-xs md:max-w-sm">
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-muted shadow-xl">
                <Image src={movie.coverImage} alt={`Poster for ${movie.title}`} fill priority sizes="(min-width: 768px) 35vw, 80vw" className="object-cover" />
              </div>
            </div>
            <div className="reel-reveal-delay flex flex-col items-start gap-5">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold uppercase"><Film className="size-4" aria-hidden="true" /> The film collection</p>
              <h1 className="font-serif text-5xl leading-[1.06] font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">{movie.title}</h1>
              <p className="text-base text-muted-foreground">{movie.year} <span aria-hidden="true">·</span> Directed by <span className="font-medium text-foreground">{movie.creator}</span></p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground">Our rating</span>
                <StarRating rating={movie.rating} size="lg" />
              </div>
              <a href={imdbSearchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Find IMDb rating <ExternalLink className="size-4" aria-hidden="true" /></a>
              <p className="max-w-xl text-lg leading-relaxed text-foreground/80">{movie.excerpt}</p>
              <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><Tv className="size-4" /> Find where to watch <ExternalLink className="size-4" /></a>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Opens a JustWatch search for the United States. Availability changes by location; choose your country there.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        {movie.cast && movie.cast.length > 0 && <section aria-labelledby="cast-heading">
          <div className="flex flex-col gap-2"><p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">The people behind the story</p><h2 id="cast-heading" className="font-serif text-3xl font-semibold sm:text-4xl">Meet the cast</h2><p className="text-muted-foreground">The performers and the characters they bring to life.</p></div>
          <ul className="mt-8 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {movie.cast.map((person) => <li key={`${person.actor}-${person.character}`} className="flex flex-col gap-1 border-t border-border py-5"><span className="font-serif text-xl font-semibold">{person.actor}</span><span className="text-sm text-muted-foreground">as {person.character}</span></li>)}
          </ul>
        </section>}
        {movie.backdropImage && <section className="mt-14 sm:mt-20" aria-labelledby="imagery-heading"><div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">A frame of the story</p><h2 id="imagery-heading" className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">In pictures</h2></div><span className="text-sm text-muted-foreground">{movie.year}</span></div><div className="relative aspect-video overflow-hidden rounded-xl bg-muted"><Image src={movie.backdropImage} alt={`Promotional artwork for ${movie.title}`} fill sizes="(min-width: 1024px) 1100px, 100vw" className="object-cover" /></div></section>}
        {related.length > 0 && <section className="mt-14 sm:mt-20" aria-labelledby="related-heading"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Keep exploring</p><h2 id="related-heading" className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">More from the collection</h2></div><a href="/#movies" className="inline-flex items-center gap-2 text-sm font-semibold hover:text-gold">All films <ArrowRight className="size-4" /></a></div><div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{related.map((item) => <a href={`/movies/${item.slug}`} key={item.slug} className="group"><div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted"><Image src={item.data.coverImage} alt={`Poster for ${item.data.title}`} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" /></div><h3 className="mt-3 font-serif text-lg font-semibold group-hover:text-gold">{item.data.title}</h3><p className="text-sm text-muted-foreground">{item.data.year}</p></a>)}</div></section>}
      </div>
    </main>
  )
}
