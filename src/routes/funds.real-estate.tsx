import { createFileRoute } from "@tanstack/react-router";
import { FundPage } from "@/components/site/FundPage";
import { FUND_PAGES, fundPageHead } from "@/components/site/fund-content";

export const Route = createFileRoute("/funds/real-estate")({
  head: () => fundPageHead(FUND_PAGES[3]),
  component: RealEstateFundPage,
});

function RealEstateFundPage() {
  return <FundPage fund={FUND_PAGES[3]} />;
}
