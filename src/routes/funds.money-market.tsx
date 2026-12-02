import { createFileRoute } from "@tanstack/react-router";
import { FundPage } from "@/components/site/FundPage";
import { FUND_PAGES, fundPageHead } from "@/components/site/fund-content";

export const Route = createFileRoute("/funds/money-market")({
  head: () => fundPageHead(FUND_PAGES[0]),
  component: MoneyMarketFundPage,
});

function MoneyMarketFundPage() {
  return <FundPage fund={FUND_PAGES[0]} />;
}
