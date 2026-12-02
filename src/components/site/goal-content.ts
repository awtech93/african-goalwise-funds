import projectImage from "@/assets/goal-project.jpg";
import childrenImage from "@/assets/goal-family.jpg";
import retirementImage from "@/assets/goal-retirement.jpg";
import emergencyImage from "@/assets/goal-emergency.jpg";

export const GOAL_PAGES = [
  {
    id: "project",
    to: "/goals/project",
    title: "Project Goals",
    image: projectImage,
    imageAlt: "An entrepreneur planning her next project",
    tagline: "Make your next big move a planned one.",
    intro: "A home, a business, a personal milestone. Give your ambition a target and build towards it with regular investing.",
    description: "Turn a home, business or personal project into a financial goal with a target, timeline and portfolio of regulated mutual funds.",
    benefitTitle: "From ambition to something real.",
    benefits: [
      { title: "Give ambition a number", text: "A clear budget turns a big idea into a target you can work towards." },
      { title: "Build before you spend", text: "Regular contributions help you prepare for a major expense rather than rely entirely on borrowing." },
      { title: "Keep progress separate", text: "A dedicated goal keeps project money distinct from everyday spending." },
    ],
    insightTitle: "Your project. Your pace.",
    insight: "Work backwards from what you want to achieve and when you need the money. A realistic contribution plan gives each month a purpose, while a portfolio matched to your timeline helps you balance growth potential and risk.",
    milestones: ["Estimate the full project cost", "Choose your target date", "Save regularly and review your progress"],
    wealthNote: "Preparing for big expenses can help you preserve the rest of your wealth instead of starting over each time a new project comes along.",
    faq: [
      { q: "What can I create a project goal for?", a: "A home deposit, a business launch, further study or another planned expense. Define your own amount and timeline in the app." },
      { q: "What if my project timeline changes?", a: "Review your target and contribution plan as your circumstances change. Seek guidance before changing a portfolio or withdrawing close to your planned date." },
      { q: "Is my target amount guaranteed?", a: "No. Contributions build your balance, but investment values can rise or fall. The amount you reach depends on contributions, performance, fees and timing." },
    ],
  },
  {
    id: "children",
    to: "/goals/children",
    title: "Children Goals",
    image: childrenImage,
    imageAlt: "A mother and child sharing a moment together",
    tagline: "Invest in the possibilities ahead.",
    intro: "School, university, a first step into adult life. Start building today for the opportunities you want your children to have tomorrow.",
    description: "Build towards education and future opportunities for your children through regular contributions and goal-matched regulated mutual funds.",
    benefitTitle: "A head start that grows with them.",
    benefits: [
      { title: "Put time on your side", text: "Starting early gives contributions more time to accumulate and investment returns the potential to compound." },
      { title: "Prepare for education", text: "Plan for future fees before they become an immediate pressure on your household budget." },
      { title: "Build a lasting habit", text: "Small, regular contributions make their future part of your everyday financial plan." },
    ],
    insightTitle: "Their future starts with your plan.",
    insight: "Different milestones need different timelines. Set a target for each child or future expense, then review it as education costs and family circumstances change. Keep near-term needs distinct from money you can leave invested for longer.",
    milestones: ["Choose the milestone you want to support", "Estimate the future cost and date", "Contribute consistently as they grow"],
    wealthNote: "Planning ahead for your children can reduce the need to interrupt your own long-term wealth-building when education bills arrive.",
    faq: [
      { q: "Are these goals only for school fees?", a: "No. You can plan for university, vocational training or another future opportunity. Set a target that reflects what matters to your family." },
      { q: "How do I account for rising education costs?", a: "Use a realistic cost estimate and revisit it regularly. You may need to adjust contributions as fees change; investment growth is not guaranteed to keep pace with inflation." },
      { q: "Why does the timeline matter?", a: "Money needed soon generally requires a different approach from money invested for many years. Your goal is matched to a portfolio of regulated mutual funds with your timeline and risk profile in mind." },
    ],
  },
  {
    id: "retirement",
    to: "/goals/retirement",
    title: "Retirement Goal",
    image: retirementImage,
    imageAlt: "A retired couple enjoying time outdoors",
    tagline: "Build freedom for your future self.",
    intro: "Create a plan for life beyond your working years. Consistent investing today can help build the wealth you will draw on tomorrow.",
    description: "Plan for financial independence in retirement with consistent contributions and a portfolio of regulated mutual funds matched to your horizon.",
    benefitTitle: "More choice in the years ahead.",
    benefits: [
      { title: "Invest beyond payday", text: "Build assets for the time when you may no longer depend on a regular salary." },
      { title: "Let consistency count", text: "Regular investing over a long horizon gives returns the potential to compound, even when you start small." },
      { title: "Plan for independence", text: "A personal retirement goal can complement a pension and other sources of future income." },
    ],
    insightTitle: "A longer view. A steadier habit.",
    insight: "Picture the life you want in retirement, estimate what it could cost and consider the savings you already have. Start with a contribution you can sustain. Review your plan as your income changes and your retirement date gets closer.",
    milestones: ["Define your retirement horizon", "Estimate your future income needs", "Invest regularly and review over time"],
    wealthNote: "Retirement investing shifts part of today's income into assets for tomorrow, helping you build financial options beyond your working life.",
    faq: [
      { q: "Is it too late to start?", a: "You can begin at different stages of life. A shorter timeline may require a different target, contribution level and risk approach. Build a realistic plan based on your circumstances." },
      { q: "Does this replace my pension?", a: "A retirement goal can sit alongside a pension, employer scheme and other assets. Consider all your expected sources of retirement income when setting your target." },
      { q: "Will my portfolio stay the same until retirement?", a: "Your needs and tolerance for risk may change as retirement approaches. Review your goal and seek guidance on whether your portfolio remains appropriate." },
    ],
  },
  {
    id: "emergency",
    to: "/goals/emergency",
    title: "Emergency Goal",
    image: emergencyImage,
    imageAlt: "A woman enjoying a quiet moment at home",
    tagline: "A financial cushion for life's surprises.",
    intro: "Unexpected expenses should not undo years of progress. Build a dedicated reserve to help protect your everyday life and your longer-term goals.",
    description: "Build an emergency reserve to manage unexpected expenses, reduce reliance on debt and protect your longer-term wealth-building goals.",
    benefitTitle: "Protect the progress you have made.",
    benefits: [
      { title: "Handle the unexpected", text: "A separate reserve helps you prepare for urgent bills or a temporary interruption to income." },
      { title: "Reduce reliance on debt", text: "Having a cushion can reduce the need for expensive borrowing when something goes wrong." },
      { title: "Keep long-term goals intact", text: "Emergency savings can help you avoid selling longer-term investments at an unfavourable time." },
    ],
    insightTitle: "Resilience is part of building wealth.",
    insight: "Estimate your essential expenses and choose a reserve that suits your income stability and responsibilities. Prioritise access and capital preservation over chasing returns. Keep some immediately available cash for expenses that cannot wait for a fund withdrawal.",
    milestones: ["Add up your essential expenses", "Set a realistic reserve target", "Build your cushion and replenish it after use"],
    wealthNote: "An emergency reserve is not about maximising returns. It is about protecting the financial foundation that lets your other goals keep moving forward.",
    faq: [
      { q: "How much should I set aside?", a: "Base your target on essential expenses, income stability and family responsibilities. Choose a reserve that you can build sustainably and review it when your circumstances change." },
      { q: "Can I access invested emergency savings instantly?", a: "Not necessarily. Fund withdrawals depend on the fund's terms, processing times and any applicable fees. Keep immediately available cash for urgent needs and check withdrawal terms before investing." },
      { q: "What happens after I use my reserve?", a: "Resume regular contributions to rebuild it. Revisit your target if the expense reveals a change in your household's needs." },
    ],
  },
] as const;

export type GoalPageContent = (typeof GOAL_PAGES)[number];

export function goalPageHead(goal: GoalPageContent) {
  const title = `${goal.title} — Alpha Wolf Goals`;
  const url = `https://african-goalwise-funds.lovable.app${goal.to}`;
  return {
    meta: [
      { title },
      { name: "description", content: goal.description },
      { property: "og:title", content: title },
      { property: "og:description", content: goal.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}