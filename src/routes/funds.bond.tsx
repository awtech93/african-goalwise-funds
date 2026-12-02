import { createFileRoute } from "@tanstack/react-router";
import { FundPage } from "@/components/site/FundPage";
import { FUND_PAGES, fundPageHead } from "@/components/site/fund-content";

export const Route = createFileRoute("/funds/bond")({
  head: () => fundPageHead(FUND_PAGES[2]),
  component: BondFundPage,
});

function BondFundPage() {
  return <FundPage fund={FUND_PAGES[2]} />;
}
