import Image, { type StaticImageData } from "next/image";
import bedroomAfter from "@/public/images/projects/bedroom/bedroom-house-clening-after.webp";
import atticBefore from "@/public/images/projects/bedroom/bedroom-cleaning-before.webp";
import atticAfter from "@/public/images/projects/bedroom/bedroom-cleaning-after.webp";
import livingBefore from "@/public/images/projects/living-room/livingroom-house-cleaning-before.jpeg";
import livingAfter from "@/public/images/projects/living-room/livingroom-house-cleaning-after.jpeg";
import sinkBefore from "@/public/images/projects/sink/kitchen-sink-deep-cleaning-before.webp";
import sinkAfter from "@/public/images/projects/sink/kitchen-sink-deep-cleaning-after.webp";
import kitchen from "@/public/images/projects/kitchen/Kitchen-house-cleaning.webp";
import dining from "@/public/images/projects/diningroom/diningroom-house-cleaning.webp";
import bathroom from "@/public/images/projects/laundry/toilet-house-cleaning.webp";

// Real job photos that blog posts can show inside the text. Alt text describes
// only what the photo shows (never an invented location or job type).
// In a post:
//   <PostPhoto photo="kitchen" caption="…" />
//   <PostPhoto before="sink-before" after="sink-after" caption="…" />
export const postPhotos = {
  "bedroom-after": { image: bedroomAfter, alt: "Made-up bed with white linen and folded towels beside a timber dresser" },
  "attic-before": { image: atticBefore, alt: "Attic bedroom with toys and devices across the carpet before cleaning" },
  "attic-after": { image: atticAfter, alt: "Attic bedroom with a clear, vacuumed carpet and a made single bed" },
  "living-before": { image: livingBefore, alt: "Cluttered living room with sofas and a timber TV unit before cleaning" },
  "living-after": { image: livingAfter, alt: "Tidy living room with throws on the sofas and a clear TV unit" },
  "sink-before": { image: sinkBefore, alt: "Stainless steel sink with food residue and water marks" },
  "sink-after": { image: sinkAfter, alt: "Polished stainless steel sink with a clean drain" },
  kitchen: { image: kitchen, alt: "Clean kitchen with a black stone benchtop and white gloss cabinets" },
  dining: { image: dining, alt: "Tidy dining area with a white table and black chairs, opening onto the kitchen" },
  bathroom: { image: bathroom, alt: "Clean bathroom with dark tiles, a walk-in shower and a washing machine" },
} satisfies Record<string, { image: StaticImageData; alt: string }>;

type PhotoKey = keyof typeof postPhotos;

function Photo({ id, label, sizes }: { id: PhotoKey; label?: string; sizes: string }) {
  const { image, alt } = postPhotos[id];
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-media">
      <Image src={image} alt={alt} fill sizes={sizes} placeholder="blur" className="object-cover" />
      {label && (
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
          {label}
        </span>
      )}
    </div>
  );
}

export function PostPhoto({
  photo,
  before,
  after,
  caption,
}: {
  photo?: PhotoKey;
  before?: PhotoKey;
  after?: PhotoKey;
  caption?: string;
}) {
  const pair = before && after;
  if (!pair && !photo) return null;

  return (
    <figure className="my-10">
      {pair ? (
        <div className="grid grid-cols-2 gap-3">
          <Photo id={before} label="Before" sizes="(min-width: 768px) 21rem, 50vw" />
          <Photo id={after} label="After" sizes="(min-width: 768px) 21rem, 50vw" />
        </div>
      ) : (
        <Photo id={photo!} sizes="(min-width: 768px) 42rem, 100vw" />
      )}
      {caption && <figcaption className="mt-3 text-[0.9375rem] leading-[1.6] text-charcoal">{caption}</figcaption>}
    </figure>
  );
}
