// Completed cleaning projects, shown on /projects.
//
// NEVER add invented projects (CLAUDE.md). Each entry must be a real job with
// real before/after photos taken from the same angle. Describe only what the
// photos show: no invented suburbs, dates or tasks.
//
// Entries marked placeholder: true are hidden when SHOW_PLACEHOLDER_PROJECTS is
// false. If nothing real is left, the page shows an honest "coming soon"
// message and stays out of Google.

import type { StaticImageData } from "next/image";
// Before/after pairs from real jobs.
import livingRoomBefore from "@/public/images/projects/living-room/livingroom-house-cleaning-before.jpeg";
import livingRoomAfter from "@/public/images/projects/living-room/livingroom-house-cleaning-after.jpeg";
import bedroomBefore from "@/public/images/projects/bedroom/bedroom-house-clening-before.webp";
import bedroomAfter from "@/public/images/projects/bedroom/bedroom-house-clening-after.webp";
import atticBefore from "@/public/images/projects/bedroom/bedroom-cleaning-before.webp";
import atticAfter from "@/public/images/projects/bedroom/bedroom-cleaning-after.webp";
import sinkBefore from "@/public/images/projects/sink/kitchen-sink-deep-cleaning-before.webp";
import sinkAfter from "@/public/images/projects/sink/kitchen-sink-deep-cleaning-after.webp";
import floorBefore from "@/public/images/projects/comercialfloor/commercial-floor-cleaning-before.webp";
import floorAfter from "@/public/images/projects/comercialfloor/commercial-floor-cleaning-after.webp";
// Oven pair (public/images/projects/oven) is NOT shown: the before and after
// photos don't appear to be the same oven. Re-add it only once confirmed.

// Single photos of finished work (no before/after). To add one, import the
// image here and add { id, service, alt, image } to allGalleryPhotos below.
import kitchenPhoto from "@/public/images/projects/kitchen/Kitchen-house-cleaning.webp";
import diningPhoto from "@/public/images/projects/diningroom/diningroom-house-cleaning.webp";
import bathroomPhoto from "@/public/images/projects/laundry/toilet-house-cleaning.webp";
import trayRackPhoto from "@/public/images/projects/comercial/comercial-kitchen-clean-after.webp";
import dishStationPhoto from "@/public/images/projects/comercial/comercial-kitchen-cleaning-after.webp";
import staffToiletPhoto from "@/public/images/projects/comercial/toilet-floor-cleaning-after.jpeg";

export const SHOW_PLACEHOLDER_PROJECTS = true;

/**
 * Services shown as tabs on /projects, in this order (slugs from
 * config/services.ts). Each tab shows its before/after projects first (the
 * first one full width), then its single photos.
 */
export const PROJECT_SERVICES = ["regular-house-cleaning", "commercial-cleaning"];

/** Short line under each service heading on /projects. */
export const PROJECT_GROUP_INTROS: Record<string, string> = {
  "regular-house-cleaning": "Lived-in rooms cleared, cleaned and reset, ready to enjoy again.",
  "commercial-cleaning":
    "Kitchens, back-of-house areas and amenities in working businesses, cleaned and ready for the next shift.",
};

export type Project = {
  slug: string;
  title: string;
  /** Service slug from config/services.ts. */
  service: string;
  /** Suburb slug from config/service-areas.ts. Omit if not known. */
  suburb?: string;
  /** Display date, e.g. "March 2027". Omit if not known. */
  date?: string;
  summary: string;
  scope: string[];
  /** Real photos. Omit only on placeholders, which show "Photo here" boxes. */
  photos?: { before: StaticImageData; after: StaticImageData; alt: string };
  placeholder?: boolean;
};

/** A single photo of finished work (no before/after). */
export type GalleryPhoto = {
  id: string;
  /** Service slug from config/services.ts. */
  service: string;
  /** Describes what the photo shows, for screen readers and Google Images. */
  alt: string;
  /** Real photo. Omit only on placeholders, which show a "Photo here" box. */
  image?: StaticImageData;
  placeholder?: boolean;
};

const allProjects: Project[] = [
  // Regular House Cleaning
  {
    slug: "living-room-reset",
    title: "Living room reset",
    service: "regular-house-cleaning",
    summary:
      "A busy, lived-in living room brought back to order: clutter cleared away, surfaces wiped and the space reset so it's ready to relax in.",
    scope: [
      "Clutter cleared from the floor and furniture",
      "TV unit wiped and tidied",
      "Sofas and cushions straightened",
    ],
    photos: {
      before: livingRoomBefore,
      after: livingRoomAfter,
      alt: "Living room with grey sofas, a rug and a timber TV unit",
    },
  },
  {
    slug: "bedroom-fresh-linen",
    title: "Bedroom refresh with fresh linen",
    service: "regular-house-cleaning",
    summary:
      "An unmade bedroom turned around with a freshly made bed, folded towels and dusted surfaces, leaving the room calm and welcoming.",
    scope: ["Bed stripped and remade with fresh linen", "Towels folded and set out", "Surfaces dusted"],
    photos: {
      before: bedroomBefore,
      after: bedroomAfter,
      alt: "Bedroom with a queen bed, timber dresser and mirror",
    },
  },
  {
    slug: "attic-bedroom-tidy",
    title: "Attic bedroom tidy and clean",
    service: "regular-house-cleaning",
    summary:
      "A child's attic bedroom with toys and devices across the floor, cleared, vacuumed and finished with a neatly made bed.",
    scope: ["Floor cleared and vacuumed", "Bed made with fresh linen", "Shelves tidied"],
    photos: {
      before: atticBefore,
      after: atticAfter,
      alt: "Attic bedroom with a sloped ceiling, built-in shelves and a single bed",
    },
  },

  // Commercial Cleaning
  {
    slug: "back-of-house-floor-clean",
    title: "Back-of-house floor and wall clean",
    service: "commercial-cleaning",
    summary:
      "A back-of-house area in a working food business, with debris on the floor and splatter on the walls, cleaned back to a hygienic, workable space.",
    scope: [
      "Debris and food waste removed",
      "Floor cleaned",
      "Splatter marks removed from the walls",
      "Benchtop wiped down",
    ],
    photos: {
      before: floorBefore,
      after: floorAfter,
      alt: "Back-of-house storage area with a dark vinyl floor and white walls",
    },
  },
  {
    slug: "stainless-sink-deep-clean",
    title: "Stainless steel sink deep clean",
    service: "commercial-cleaning",
    summary: "A stained, water-marked sink cleaned and polished until the stainless steel shines again.",
    scope: [
      "Food residue and water marks removed",
      "Drain and plug hole cleaned",
      "Stainless steel polished",
    ],
    photos: {
      before: sinkBefore,
      after: sinkAfter,
      alt: "Stainless steel kitchen sink set into a grey stone benchtop",
    },
  },
];

const allGalleryPhotos: GalleryPhoto[] = [
  {
    id: "kitchen",
    service: "regular-house-cleaning",
    alt: "Clean kitchen with a black stone benchtop and white gloss cabinets",
    image: kitchenPhoto,
  },
  {
    id: "dining-area",
    service: "regular-house-cleaning",
    alt: "Tidy dining area with a white table and black chairs, opening onto the kitchen",
    image: diningPhoto,
  },
  {
    id: "bathroom-laundry",
    service: "regular-house-cleaning",
    alt: "Clean bathroom with dark tiles, a walk-in shower and a washing machine",
    image: bathroomPhoto,
  },
  {
    id: "tray-rack",
    service: "commercial-cleaning",
    alt: "Commercial kitchen tray rack on a stainless steel shelf",
    image: trayRackPhoto,
  },
  {
    id: "dish-station",
    service: "commercial-cleaning",
    alt: "Commercial dish-washing station with stainless steel sinks",
    image: dishStationPhoto,
  },
  {
    id: "staff-toilet",
    service: "commercial-cleaning",
    alt: "Clean staff toilet with a grey vinyl floor",
    image: staffToiletPhoto,
  },
];

const isVisible = (item: { placeholder?: boolean }) => SHOW_PLACEHOLDER_PROJECTS || !item.placeholder;

export const projects = allProjects.filter(isVisible);
export const galleryPhotos = allGalleryPhotos.filter(isVisible);

/** True once at least one real project or photo is published. Controls indexing. */
export const hasRealProjects = [...allProjects, ...allGalleryPhotos].some((item) => !item.placeholder);
