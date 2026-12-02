import { createFileRoute } from "@tanstack/react-router";
import { GoalPage } from "@/components/site/GoalPage";
import { GOAL_PAGES, goalPageHead } from "@/components/site/goal-content";

export const Route = createFileRoute("/goals/retirement")({
  head: () => goalPageHead(GOAL_PAGES[2]),
  component: RetirementGoalPage,
});

function RetirementGoalPage() {
  return <GoalPage goal={GOAL_PAGES[2]} />;
}