// Fallback typings for editors/linters that don't load Astro's TS plugin.
// This keeps `.astro` templates from erroring on JSX intrinsic elements.
declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare module "astro:transitions" {
  export const ClientRouter: any;
  export const fade: any;
  export const slide: any;
}
