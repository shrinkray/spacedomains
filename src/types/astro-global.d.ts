/// <reference types="astro/client" />

/** Present in `.astro` frontmatter; declared for tooling that does not load `astro/env.d.ts`. */
declare const Astro: Readonly<
  import("astro/dist/types/public/context.js").AstroGlobal
>;
declare const Fragment: any;
