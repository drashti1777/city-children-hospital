/** True when `pathname` is the nav item's page or one of its sub-pages (Home only matches "/"). */
export function isActiveNav(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
