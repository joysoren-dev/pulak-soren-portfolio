import { getPortfolioData } from "@/lib/db/seed";
import { PortfolioShell } from "@/components/PortfolioShell";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const { profile, projects } = await getPortfolioData();
  return <PortfolioShell profile={profile} projects={projects} />;
}
