import Link from "next/link"
import { PhotoFan } from "@/components/PhotoFan"

const ALANA_PHOTOS = [
  "/images/alana/2.jpg",
  "/images/alana/1.jpeg",
  "/images/alana/3.jpg",
]

export default function Home() {
  return (
    <div className="px-12 pt-12 flex flex-col h-full relative">
<p style={{ fontSize: 22, letterSpacing: "-0.05em", lineHeight: 1.9, position: "relative", zIndex: 1, fontFamily: "var(--font-sono)" }} className="text-stone-900">Heya! I'm Alana. I love bringing people together and finding joy in the small details of life. Right now, I design for transparent health insurance at <Link href="https://yuzu.health/" target="_blank" rel="noopener noreferrer" className="themed-link">Yuzu</Link>, host whimsical events, and <Link href="https://alanawu.substack.com/" target="_blank" rel="noopener noreferrer" className="themed-link">collect observations</Link> on day to day life. Next, I'm excited for blindfolded dinners, city wide hide & seek, and paint brush dueling. You can spot me <span className="themed-link photo-hover">cooking with friends{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/alana/cooking.jpg" alt="" className="photo-hover-img photo-hover-img--lg" /></span>, going on <span className="themed-link photo-hover">long walks{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/alana/walks.jpg" alt="" className="photo-hover-img" /></span> without my phone, or <span className="themed-link photo-hover">painting random objects{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/images/alana/painting.jpg" alt="" className="photo-hover-img" /></span> I find on the street.</p>

      <div className="mt-auto pt-8">
        <PhotoFan photos={ALANA_PHOTOS} />
      </div>
    </div>
  )
}
