/**
 * Fallback for tools that type-check `.astro` frontmatter without loading full `astro/client`.
 * Augments / merges with Astro’s own `astro:assets` types when present.
 */
declare module "astro:assets" {
  export const Image: typeof import("astro/components").Image;
  export const Picture: typeof import("astro/components").Picture;
  export function getImage(
    options: import("astro").UnresolvedImageTransform,
  ): Promise<import("astro").GetImageResult>;
}
