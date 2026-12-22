import { Suspense } from "react";
import { BrandMark } from "@/components/Brand";
import { logout } from "../actions";
import { AdminNav, AdminNavLinks } from "./AdminNav";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="adm-shell">
      <aside className="adm-side">
        <div className="adm-side__brand">
          <BrandMark className="adm-side__mark" stroke="var(--red)" />
          <div>
            <b>Greater Kharadi</b>
            <span>Leads admin</span>
          </div>
        </div>
        <Suspense fallback={<AdminNavLinks />}>
          <AdminNav />
        </Suspense>
        <form action={logout} className="adm-side__foot">
          <button type="submit" className="adm-btn adm-btn--ghost adm-btn--block">
            Sign out
          </button>
        </form>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
