import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function StarRating({ rating }: { rating: number }) {
  const stars = Math.round(rating / 2)
  return (
    <span className="text-yellow-500">
      {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
      <span className="text-gray-400 ml-2 text-sm">{rating} / 10 IMDb</span>
    </span>
  )
}

function RouteComponent() {
  const movie = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <Link to="/" className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors mb-8 text-sm">
          ← Back to catalog
        </Link>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Poster */}
          <div className="w-full md:w-[320px] flex-shrink-0">
            <div className="aspect-[2/3] overflow-hidden rounded-2xl bg-gray-800">
              <img
                src={movie.image}
                alt={movie.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1">
            {/* Genre + Rating badges */}
            <div className="flex gap-2 flex-wrap mb-4">
              <span className="px-3 py-1 bg-red-600/20 text-red-400 text-xs font-medium rounded-full border border-red-600/30">
                {movie.genre}
              </span>
              <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-medium rounded-full">
                {movie.rating}
              </span>
            </div>

            <h1 className="text-4xl font-bold mb-2 leading-tight">{movie.name}</h1>

            <div className="flex items-center gap-4 text-gray-400 text-sm mb-4">
              <span>{movie.year}</span>
              <span>·</span>
              <span>{movie.duration}</span>
              <span>·</span>
              <span>Directed by {movie.director}</span>
            </div>

            <div className="mb-6">
              <StarRating rating={movie.imdbRating} />
            </div>

            <p className="text-gray-300 leading-relaxed mb-8">{movie.description}</p>

            {/* Purchase */}
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Digital HD Purchase</p>
                  <p className="text-3xl font-bold">${movie.price}</p>
                </div>
                <BuyButton
                  productId={movie.id}
                  className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold border-red-600 hover:border-red-700 rounded-xl text-base"
                />
              </div>
              <p className="text-gray-500 text-xs">
                ✓ Instant digital delivery &nbsp;·&nbsp; ✓ HD quality &nbsp;·&nbsp; ✓ Lifetime access
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
