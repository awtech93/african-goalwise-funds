import { createFileRoute } from "@tanstack/react-router";
import { GoalPage } from "@/components/site/GoalPage";
import { GOAL_PAGES, goalPageHead } from "@/components/site/goal-content";

export const Route = createFileRoute("/goals/children")({
  head: () => goalPageHead(GOAL_PAGES[1]),
  component: ChildrenGoalsPage,
});

function ChildrenGoalsPage() {
  return <GoalPage goal={GOAL_PAGES[1]} />;
}