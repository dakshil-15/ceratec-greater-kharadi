import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { BrandMark } from "@/components/Brand";
import { getAdminSession, isAdminConfigured } from "@/lib/server/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

async function RedirectIfSignedIn() {
  if (await getAdminSession()) redirect("/admin");
  return null;
}

export default function LoginPage() {
  return (
    <main className="adm-login">
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      <div className="adm-login__card">
        <BrandMark className="adm-login__logo" stroke="var(--red)" />
        <h1>Leads admin</h1>
        <p className="adm-muted">Codename Greater Kharadi</p>
        {!isAdminConfigured() && (
          <p className="adm-alert">
            Admin login is not configured. Set <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code> and{" "}
            <code>ADMIN_SESSION_SECRET</code> (32+ characters).
          </p>
        )}
        <LoginForm />
      </div>
    </main>
  );
}
