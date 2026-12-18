const HEIGHTS = [220, 430, 220] // side | middle (much taller) | side

export function PhotoFan({ photos }: { photos: string[] }) {
  return (
    <div className="flex gap-6 items-center w-full">
      {photos.map((src, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            minWidth: 0,
            height: HEIGHTS[i] ?? 340,
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />
        </div>
      ))}
    </div>
  )
}
