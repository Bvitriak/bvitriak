import { Portfolio } from "@/components/portfolio/Portfolio";
import { portfolioMetadata } from "@/content/metadata";

export const metadata = portfolioMetadata("en");

export default function HomePage() {
  return <Portfolio locale="en" />;
}
