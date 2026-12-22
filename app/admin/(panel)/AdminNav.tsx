"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
];

export function AdminNav() {
  return <AdminNavLinks pathname={usePathname()} />;
}

/** Static markup; also used as the Suspense fallback while the pathname is unknown. */
export function AdminNavLinks({ pathname }: { pathname?: string }) {
  return (
    <nav className="adm-nav" aria-label="Admin">
      {LINKS.map((link) => {
        const active =
          pathname !== undefined && (link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href));
        return (
          <Link key={link.href} href={link.href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
      <a href="/" target="_blank" rel="noopener">
        View site &#8599;
      </a>
    </nav>
  );
}
