import type { Metadata } from "next";
import { ADMIN_REALM, isAuthed, realmPassword } from "@/lib/admin/auth";
import { loadAdminData } from "@/lib/admin/data";
import { LoginForm } from "./LoginForm";
import { login, logout } from "./actions";
import { AdminDashboard } from "@/components/organisms/AdminDashboard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Private",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AdminPage() {
  if (!realmPassword(ADMIN_REALM)) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="neo p-8 max-w-md text-center">
          <h1 className="text-xl font-bold mb-2">Admin is locked</h1>
          <p className="text-foreground-muted text-sm">
            Set a strong ADMIN_PASSWORD (12+ characters) in the server environment to enable this page.
          </p>
        </div>
      </main>
    );
  }
  if (!(await isAuthed(ADMIN_REALM))) return <LoginForm login={login} />;

  const data = loadAdminData();
  if (!data) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="neo p-8 max-w-md text-center">
          <h1 className="text-xl font-bold mb-2">Data could not be opened</h1>
          <p className="text-foreground-muted text-sm">
            The encrypted data file is missing or was encrypted with a different password. Re-run
            scripts/admin-encrypt.mjs with the current ADMIN_PASSWORD.
          </p>
        </div>
      </main>
    );
  }
  return <AdminDashboard data={data} logoutAction={logout} />;
}
