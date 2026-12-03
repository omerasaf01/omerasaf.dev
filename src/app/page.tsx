import { PortfolioShell } from "@/components/PortfolioShell";
import { getGithubRepos } from "@/lib/github";

export const revalidate = 3600;

export default async function HomePage() {
  const repos = await getGithubRepos();
  return <PortfolioShell repos={repos} />;
}
