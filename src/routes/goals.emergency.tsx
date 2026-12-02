import { createFileRoute } from "@tanstack/react-router";
import { GoalPage } from "@/components/site/GoalPage";
import { GOAL_PAGES, goalPageHead } from "@/components/site/goal-content";

export const Route = createFileRoute("/goals/emergency")({
  head: () => goalPageHead(GOAL_PAGES[3]),
  component: EmergencyGoalPage,
});

function EmergencyGoalPage() {
  return <GoalPage goal={GOAL_PAGES[3]} />;
}