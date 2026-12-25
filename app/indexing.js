// Remove a route from this set only after its draft has been reviewed for launch.
export const REVIEW_NOINDEX_PATHS = new Set(["privatlivspolitik"]);

// The old WordPress archives repeat posts from /blog/. Keep their links usable.
export const NOINDEX_PATHS = new Set([
  ...REVIEW_NOINDEX_PATHS, "author/lene", "author/sif", "category/uncategorized",
]);
