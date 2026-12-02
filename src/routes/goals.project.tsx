import { createFileRoute } from "@tanstack/react-router";
import { GoalPage } from "@/components/site/GoalPage";
import { GOAL_PAGES, goalPageHead } from "@/components/site/goal-content";

export const Route = createFileRoute("/goals/project")({
  head: () => goalPageHead(GOAL_PAGES[0]),
  component: ProjectGoalsPage,
});

function ProjectGoalsPage() {
  return <GoalPage goal={GOAL_PAGES[0]} />;
}