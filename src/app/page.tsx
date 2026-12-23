import { PortfolioShell } from "@/components/PortfolioShell";
import { getGithubRepos } from "@/lib/github";
import { getPublishedArticles } from "@/lib/articles";

export const revalidate = 300;

export default async function HomePage() {
  const [repos, latestArticles] = await Promise.all([
    getGithubRepos(),
    getPublishedArticles(3),
  ]);
  return <PortfolioShell repos={repos} latestArticles={latestArticles} />;
}
