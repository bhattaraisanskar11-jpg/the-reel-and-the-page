import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import type { Review } from '@/lib/reviews'

export function FilmShowcase({ movies }: { movies: Review[] }) {
  if (!movies.length) return null

  return (
    <section id="movies" aria-labelledby="movies-heading" className="border-b border-border bg-secondary/50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">The film collection</p>
            <h2 id="movies-heading" className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">A closer look at cinema.</h2>
            <p className="text-muted-foreground">Explore the stories, the faces, and where to find them.</p>
          </div>
          <a href="#recent" className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-gold">All reviews <ArrowRight className="size-4" aria-hidden="true" /></a>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:gap-5 sm:px-0">
          {movies.map((movie) => (
            <a key={movie.id} href={`/movies/${movie.id.slice(6)}`} className="group w-40 shrink-0 snap-start sm:w-48">
              <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-muted shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
                <Image src={movie.coverImage} alt={`Poster for ${movie.title}`} fill sizes="192px" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <div className="mt-3 flex items-start justify-between gap-2">
                <div><h3 className="font-serif text-lg leading-tight font-semibold group-hover:text-gold">{movie.title}</h3><p className="mt-1 text-sm text-muted-foreground">{movie.year} · {movie.creator}</p></div>
                <ArrowRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
