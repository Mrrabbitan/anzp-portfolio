import { unstable_setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { StackCards } from "@/components/sections/stack-cards";
import { PerformanceDashboard } from "@/components/sections/performance-dashboard";
import { FeaturedStrategies } from "@/components/sections/featured-strategies";
import { LatestResearch } from "@/components/sections/latest-research";
import { GitHubActivity } from "@/components/sections/github-activity";

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  return (
    <>
      <Hero />
      <StackCards />
      <PerformanceDashboard />
      <FeaturedStrategies />
      <LatestResearch />
      <GitHubActivity />
    </>
  );
}
