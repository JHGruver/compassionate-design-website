import type { Metadata } from "next";
import { ANDCHILL_REALM, isAuthed, realmPassword } from "@/lib/admin/auth";
import { loadPartnerPlan } from "@/lib/admin/data";
import { LoginForm } from "@/app/admin/LoginForm";
import { PartnerPlanView } from "@/components/organisms/PartnerPlan/PartnerPlanView";
import { login, logout } from "./actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Private", robots: { index: false, follow: false, nocache: true } };

function Notice({ title, text }: { title: string; text: string }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="neo p-8 max-w-md text-center">
        <h1 className="text-xl font-bold mb-2">{title}</h1>
        <p className="text-foreground-muted text-sm">{text}</p>
      </div>
    </main>
  );
}

export default async function AndChillPartnersPage() {
  if (!realmPassword(ANDCHILL_REALM)) return <Notice title="Locked" text="This area is not configured yet." />;
  if (!(await isAuthed(ANDCHILL_REALM))) return <LoginForm login={login} title="&chill partners" hint="Enter the partner password you were given." />;
  const plan = loadPartnerPlan();
  if (!plan) return <Notice title="Data could not be opened" text="The plan file is missing or was encrypted with a different password." />;
  return <PartnerPlanView plan={plan} logoutAction={logout} />;
}
