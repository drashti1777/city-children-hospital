/**
 * Short branded splash that fades itself out with CSS only. It never needs JS, so it cannot
 * block no-JS visitors, and it is removed entirely for reduced-motion users (see globals.css).
 */
export function PageLoader() {
  return (
    <div id="page-loader" aria-hidden className="page-loader">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-100 border-t-brand-500" />
    </div>
  );
}
