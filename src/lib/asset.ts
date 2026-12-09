// Prefix a public-asset path (e.g. "/images/products/x.jpg") with the
// build's base URL so the site works both at a domain root (base "/")
// and under a subpath such as GitHub Pages (base "/nokia-technama/").
export function assetUrl(path?: string | null): string | undefined {
  if (!path) return undefined;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

// Router basename derived from the same base ("" for root builds).
export const routerBasename =
  import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';
