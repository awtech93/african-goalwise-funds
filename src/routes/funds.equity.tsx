import { createFileRoute } from "@tanstack/react-router";
import { FundPage } from "@/components/site/FundPage";
import { FUND_PAGES, fundPageHead } from "@/components/site/fund-content";

export const Route = createFileRoute("/funds/equity")({
  head: () => fundPageHead(FUND_PAGES[1]),
  component: EquityFundPage,
});

function EquityFundPage() {
  return <FundPage fund={FUND_PAGES[1]} />;
}
