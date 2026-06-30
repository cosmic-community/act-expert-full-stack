// app/games/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getGameBySlug, getMetafieldValue, getDisplayPrice } from '@/lib/cosmic'
import PlatformTags from '@/components/PlatformTags'
import GameDetailActions from '@/components/GameDetailActions'

export const revalidate = 60

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const game = await getGameBySlug(slug)

  if (!game) {
    notFound()
  }

  const title = getMetafieldValue(game.metadata?.title) || game.title
  const description = getMetafieldValue(game.metadata?.description)
  const systemReq = getMetafieldValue(game.metadata?.system_requirements)
  const { current, original, hasDiscount } = getDisplayPrice(game)
  const poster = game.metadata?.poster?.imgix_url
  const screenshots = game.metadata?.screenshots || []
  const genreName = getMetafieldValue(game.metadata?.genre?.metadata?.name)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link href="/shop" className="mb-6 inline-flex items-center gap-1 text-sm text-gray-400 hover:text-neon">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          {poster ? (
            <img
              src={`${poster}?w=1000&h=1333&fit=crop&auto=format,compress`}
              alt={title}
              width={500}
              height={667}
              className="w-full rounded-xl border border-panel object-cover"
            />
          ) : (
            <div className="flex aspect-[3/4] w-full items-center justify-center rounded-xl border border-panel bg-panel text-gray-600">
              No Image
            </div>
          )}

          {screenshots.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {screenshots.slice(0, 6).map((shot, i) => (
                <img
                  key={i}
                  src={`${shot.imgix_url}?w=400&h=240&fit=crop&auto=format,compress`}
                  alt={`${title} screenshot ${i + 1}`}
                  width={200}
                  height={120}
                  className="aspect-video w-full rounded-lg border border-panel object-cover"
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-3xl font-extrabold text-white md:text-4xl">{title}</h1>
          {genreName && (
            <span className="mt-3 inline-block rounded-full bg-cyber/20 px-3 py-1 text-sm font-medium text-cyber">
              {genreName}
            </span>
          )}
          <div className="mt-4">
            <PlatformTags platforms={game.metadata?.platforms} />
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-neon">${current.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-xl text-gray-500 line-through">${original.toFixed(2)}</span>
            )}
          </div>

          <GameDetailActions
            id={game.id}
            slug={game.slug}
            title={title}
            price={current}
            posterUrl={poster ? `${poster}?w=200&h=280&fit=crop&auto=format,compress` : ''}
          />

          {description && (
            <div className="mt-8">
              <h2 className="mb-2 text-lg font-bold text-white">About</h2>
              <p className="leading-relaxed text-gray-300">{description}</p>
            </div>
          )}

          {systemReq && (
            <div className="mt-6 rounded-xl border border-panel bg-panel/40 p-5">
              <h2 className="mb-2 text-lg font-bold text-white">System Requirements</h2>
              <p className="whitespace-pre-line text-sm text-gray-300">{systemReq}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}