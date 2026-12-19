import Link from "next/link"
import { sections } from "@/content"
import { Gallery } from "@/components/Gallery"
import { ItemList } from "@/components/ItemList"
import { DetailListScrollSection } from "@/components/DetailListScrollSection"
import { PhotoFan } from "@/components/PhotoFan"
import { CursorHoverImage } from "@/components/CursorHoverImage"

const ALANA_PHOTOS = [
  "/images/alana/2.jpg",
  "/images/alana/1.jpeg",
  "/images/alana/3.jpg",
]

export default function Home() {
  return (
    <>
      {/* ── Home ── */}
      <section
        id="home"
        className="min-h-[calc(100vh+24px)] px-5 pt-8 md:px-12 md:pt-12 flex flex-col relative"
        style={{ scrollSnapAlign: "start" }}
      >
        <p style={{ letterSpacing: "-0.05em", lineHeight: 1.9, position: "relative", zIndex: 1, fontFamily: "var(--font-sono)" }} className="text-stone-900 text-[17px] md:text-[22px]">
          Heya! I&apos;m Alana. I love bringing people together and finding joy in the small details of life. Right now, I design for transparent health insurance at{" "}
          <Link href="https://yuzu.health/" target="_blank" rel="noopener noreferrer" className="themed-link themed-link--solid">Yuzu</Link>,
          {" "}host whimsical events, and{" "}
          <Link href="https://alanawu.substack.com/" target="_blank" rel="noopener noreferrer" className="themed-link themed-link--solid">collect observations</Link>
          {" "}on day to day life.
          <span className="md:hidden block mt-[1em]" />{" "}Next, I&apos;m excited for blindfolded dinners, city wide hide &amp; seek, and paint brush dueling. You can spot me{" "}
          <CursorHoverImage src="/images/alana/cooking.jpg" width={336} variant={4}>cooking with friends</CursorHoverImage>,
          {" "}going on{" "}
          <CursorHoverImage src="/images/alana/walks.jpg" cropY={24} variant={5}>long walks</CursorHoverImage>
          {" "}without my phone, or{" "}
          <CursorHoverImage src="/images/alana/painting.jpg" cropY={24} variant={3}>painting random objects</CursorHoverImage>
          {" "}I find on the street.
        </p>

        <div className="mt-auto pt-8 pb-10">
          <PhotoFan photos={ALANA_PHOTOS} />
        </div>
      </section>

      {/* ── All sections ── */}
      {sections.filter((s) => s.slug !== "").map((section) => (
        <section
          key={section.slug}
          id={section.slug}
          style={section.contentType !== "detail-list" ? { scrollSnapAlign: "start" } : undefined}
        >
          {section.contentType === "detail-list" && (
            <DetailListScrollSection
              label={section.label}
              items={section.items}
              maxItems={section.slug === "gathering-people" ? 8 : undefined}
            />
          )}

          {section.contentType === "gallery" && section.natural && (
            <div className="p-4 md:p-6">
              <h2 className="text-lg font-semibold mb-1">{section.label}</h2>
              <Gallery items={section.items} natural intro={section.intro} introItems={section.introItems} />
            </div>
          )}

          {section.contentType === "gallery" && !section.natural && (
            <div className="p-4 md:p-6 max-w-2xl">
              <h2 className="text-lg font-semibold mb-1">{section.label}</h2>
              <Gallery items={section.items} />
            </div>
          )}

          {section.contentType === "list" && (
            <div className="p-4 md:p-6 max-w-2xl">
              <ItemList items={section.items} />
            </div>
          )}
        </section>
      ))}
    </>
  )
}
