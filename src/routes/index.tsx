import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products from '@/data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/')({
  component: MoviesIndex,
})

const GENRES = ['All', 'Action', 'Sci-Fi', 'Drama', 'Thriller', 'Crime', 'Horror', 'Animation']

function StarRating({ rating }: { rating: number }) {
  const stars = Math.round(rating / 2)
  return (
    <span className="text-yellow-500 text-sm">
      {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
      <span className="text-gray-500 ml-1 text-xs">{rating}/10</span>
    </span>
  )
}

function MoviesIndex() {
  const [activeGenre, setActiveGenre] = useState('All')

  const filtered = activeGenre === 'All'
    ? products
    : products.filter((p) => p.genre === activeGenre)

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-b from-gray-900 to-gray-950 py-16 px-6 text-center">
        <h1 className="text-5xl font-bold mb-3 tracking-tight">🎬 CineStore</h1>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          Own your favorite films forever. Instant digital delivery.
        </p>
      </div>

      {/* Genre Filter */}
      <div className="sticky top-0 z-10 bg-gray-950/90 backdrop-blur border-b border-gray-800 px-6 py-3">
        <div className="max-w-7xl mx-auto flex gap-2 overflow-x-auto scrollbar-none">
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => setActiveGenre(genre)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeGenre === genre
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Movie Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <p className="text-gray-500 text-sm mb-6">
          {filtered.length} title{filtered.length !== 1 ? 's' : ''} available
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {filtered.map((movie) => (
            <div key={movie.id} className="group flex flex-col">
              <Link
                to="/products/$productId"
                params={{ productId: movie.id.toString() }}
                className="block"
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-gray-800 mb-3">
                  <img
                    src={movie.image}
                    alt={movie.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-0.5 rounded-full">
                    {movie.rating}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-end p-3">
                    <span className="text-sm font-semibold text-white">View Details</span>
                  </div>
                </div>
              </Link>
              <div className="flex flex-col flex-1">
                <Link
                  to="/products/$productId"
                  params={{ productId: movie.id.toString() }}
                >
                  <h2 className="font-semibold text-sm leading-snug hover:text-red-400 transition-colors line-clamp-2 mb-1">
                    {movie.name}
                  </h2>
                </Link>
                <p className="text-gray-500 text-xs mb-1">{movie.year} · {movie.duration}</p>
                <StarRating rating={movie.imdbRating} />
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-white font-bold">${movie.price}</span>
                  <BuyButton productId={movie.id} className="text-xs px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700 rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
