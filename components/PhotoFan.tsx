const NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.18'/%3E%3C/svg%3E"), url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35 0.08' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.12'/%3E%3C/svg%3E")`

function Photo({ src, style }: { src: string; style?: React.CSSProperties }) {
  return (
    <div style={{ overflow: "hidden", position: "relative", ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
      />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: NOISE, backgroundSize: "256px 256px, 512px 512px" }} />
    </div>
  )
}

const HEIGHTS = [220, 430, 220] // side | middle (taller) | side

export function PhotoFan({ photos }: { photos: string[] }) {
  const [left, middle, right] = photos

  return (
    <>
      {/* Mobile: portrait only, centered */}
      <div className="md:hidden flex justify-center w-full">
        <Photo src={middle} style={{ width: "75%", height: 320 }} />
      </div>

      {/* Desktop: original three-photo fan */}
      <div className="hidden md:flex gap-6 items-center w-full">
        {photos.map((src, i) => (
          <Photo key={i} src={src} style={{ flex: 1, minWidth: 0, height: HEIGHTS[i] ?? 340 }} />
        ))}
      </div>
    </>
  )
}
