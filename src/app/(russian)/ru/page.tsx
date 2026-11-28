import { Portfolio } from "@/components/portfolio/Portfolio";
import { portfolioMetadata } from "@/content/metadata";

export const metadata = portfolioMetadata("ru");

export default function RussianHomePage() {
  return <Portfolio locale="ru" />;
}
