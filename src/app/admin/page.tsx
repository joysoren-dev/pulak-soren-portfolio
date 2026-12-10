import React from "react";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData } from "@/lib/db/seed";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect("/admin/login");
  }

  const { profile, projects, usingDatabase } = await getPortfolioData();

  return (
    <AdminDashboard
      initialProfile={profile}
      initialProjects={projects}
      usingDatabase={usingDatabase}
    />
  );
}
