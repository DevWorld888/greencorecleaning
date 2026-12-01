// Blog post index. Each post is two things:
//   1. an entry here (title, date, category…), typed and checked;
//   2. its text in content/blog/<slug>.mdx.
// To publish a post: write the .mdx file and add its entry below.
//
// Photos shown inside a post come from components/blog/PostPhoto.tsx.
// Posts marked placeholder: true are hidden unless SHOW_PLACEHOLDER_POSTS is
// true. While no real post exists, /blog shows a "coming soon" message and
// stays out of Google.

import type { StaticImageData } from "next/image";
import bedroomAfter from "@/public/images/projects/bedroom/bedroom-house-clening-after.webp";
import atticAfter from "@/public/images/projects/bedroom/bedroom-cleaning-after.webp";
import sinkAfter from "@/public/images/projects/sink/kitchen-sink-deep-cleaning-after.webp";

export const SHOW_PLACEHOLDER_POSTS = false;

export type PostCategory = "Home cleaning" | "Airbnb hosts" | "Moving out";

export type Post = {
  /** Also the .mdx file name and the URL: /blog/<slug>. */
  slug: string;
  title: string;
  /** Used for the meta description and the post summary on /blog. */
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  category: PostCategory;
  /** Service slug the post promotes (config/services.ts). */
  relatedService?: string;
  cover?: { image: StaticImageData; alt: string };
  placeholder?: boolean;
};

// Posts with the same date keep this order, so the first one is featured.
const allPosts: Post[] = [
  {
    slug: "airbnb-turnover-cleaning-checklist-hobart",
    title: "Airbnb Turnover Cleaning Checklist for Hobart Hosts",
    description:
      "A room-by-room Airbnb turnover checklist for Hobart hosts, plus practical tips for planning cleans around tight check-out and check-in times.",
    date: "2026-11-28",
    category: "Airbnb hosts",
    relatedService: "airbnb-cleaning",
    cover: { image: bedroomAfter, alt: "Made-up bed with white linen and folded towels in a bright bedroom" },
  },
  {
    slug: "how-often-house-cleaning",
    title: "How Often Should You Get Your House Cleaned? Weekly vs Fortnightly vs Monthly",
    description:
      "Weekly, fortnightly or monthly? Compare house cleaning frequencies and find the right schedule for your Hobart home, household and budget.",
    date: "2026-11-28",
    category: "Home cleaning",
    relatedService: "regular-house-cleaning",
    cover: { image: atticAfter, alt: "Clean attic bedroom with a made single bed and built-in bookshelves" },
  },
  {
    slug: "end-of-lease-cleaning-checklist-hobart",
    title: "End of Lease Cleaning in Hobart: A Room-by-Room Checklist",
    description:
      "Moving out in Hobart? Use this room-by-room end of lease cleaning checklist to prepare for your final inspection and protect your bond.",
    date: "2026-11-28",
    category: "Moving out",
    relatedService: "end-of-lease-cleaning",
    cover: { image: sinkAfter, alt: "Polished stainless steel sink set into a grey stone benchtop" },
  },
];

/** Published posts, newest first. */
export const posts = allPosts
  .filter((post) => SHOW_PLACEHOLDER_POSTS || !post.placeholder)
  .sort((a, b) => b.date.localeCompare(a.date));

/** True once at least one real post exists. Controls indexing of /blog. */
export const hasRealPosts = allPosts.some((post) => !post.placeholder);
