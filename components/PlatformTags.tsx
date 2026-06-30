export default function PlatformTags({ platforms }: { platforms?: string[] }) {
  if (!platforms || platforms.length === 0) {
    return null
  }

  return (
    <div className="flex flex-wrap gap-1.5">
      {platforms.map((platform) => (
        <span
          key={platform}
          className="rounded border border-panel-light bg-panel px-2 py-0.5 text-xs font-medium text-gray-300"
        >
          {platform}
        </span>
      ))}
    </div>
  )
}