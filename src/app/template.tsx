import type { ReactNode } from "react";

/** Re-mounts on each navigation, replaying the CSS fade-in. Opacity/transform only, so no layout shift. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
