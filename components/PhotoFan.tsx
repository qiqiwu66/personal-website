"use client"

const ARCH_H = 420
const mid_i = 1

export function PhotoFan({ photos }: { photos: string[] }) {
  return (
    <>
      {/* bezier arch clip — smooth vertical tangent at the join */}
      <svg style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
        <defs>
          <clipPath id="arch-clip" clipPathUnits="objectBoundingBox">
            <path d="M0,1 L0,0.4 Q0,0 0.5,0 Q1,0 1,0.4 L1,1 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="flex gap-6 items-end w-full">
        {photos.map((src, i) => (
          <div key={i} style={{ flex: 1, minWidth: 0 }}>
            <div style={{ height: ARCH_H, clipPath: "url(#arch-clip)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: i === mid_i ? "center top" : "center 40%",
                  display: "block",

                }}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
