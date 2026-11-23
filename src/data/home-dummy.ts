import type { Article, Testimonial } from "./content";

/**
 * TEMPORARY DUMMY DATA for the home page only, so the empty sections can be reviewed visually.
 * None of this is real. It is used only while `testimonials` / `articles` in content.ts are empty,
 * and every card is labelled "Dummy". Delete this file and its import in app/page.tsx before launch.
 */
export const dummyTestimonials: Testimonial[] = [
  { quote: "Sample review text. The real parent review will appear here.", author: "Parent Name 1", dummy: true },
  { quote: "Sample review text. The real parent review will appear here.", author: "Parent Name 2", dummy: true },
  { quote: "Sample review text. The real parent review will appear here.", author: "Parent Name 3", dummy: true },
  { quote: "Sample review text. The real parent review will appear here.", author: "Parent Name 4", dummy: true },
];

export const dummyArticles: Article[] = [
  { slug: "sample-article-1", title: "Sample article title one", excerpt: "Sample summary. The real health article summary will appear here.", dummy: true },
  { slug: "sample-article-2", title: "Sample article title two", excerpt: "Sample summary. The real health article summary will appear here.", dummy: true },
  { slug: "sample-article-3", title: "Sample article title three", excerpt: "Sample summary. The real health article summary will appear here.", dummy: true },
];
