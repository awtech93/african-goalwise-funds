export type FundCategory = {
  id: string;
  name: string;
  tagline: string;
  goal: string;
  risk: "Low" | "Moderate" | "High" | "Varies";
  riskLevel: number;
  horizon: string;
  indicativeReturn: string;
  description: string;
  holdings: string[];
};

export const FUND_CATEGORIES: FundCategory[] = [
  {
    id: "money-market",
    name: "Money Market / Capital Preservation",
    tagline: "Protect and grow your cash reserves",
    goal: "Emergency fund, short-term savings",
    risk: "Low",
    riskLevel: 1,
    horizon: "3 months +",
    indicativeReturn: "6 – 9% p.a.",
    description: "Funds invested in treasury bills, bank deposits and high-quality short-term instruments. Designed for stability and easy access to your money.",
    holdings: ["Treasury bills", "Term deposits", "Commercial paper"],
  },
  {
    id: "balanced",
    name: "Balanced Funds",
    tagline: "A measured mix of growth and stability",
    goal: "Home, education, mid-term goals",
    risk: "Moderate",
    riskLevel: 2,
    horizon: "3 – 5 years",
    indicativeReturn: "9 – 13% p.a.",
    description: "A diversified blend of bonds and listed equities that seeks steady growth while cushioning market swings.",
    holdings: ["Government bonds", "Corporate bonds", "Blue-chip equities"],
  },
  {
    id: "equity",
    name: "Equity Growth Funds",
    tagline: "Long-term wealth creation",
    goal: "Retirement, long-term wealth",
    risk: "High",
    riskLevel: 3,
    horizon: "5 years +",
    indicativeReturn: "12 – 18% p.a.",
    description: "Funds invested mainly in listed African companies with strong growth prospects, for investors who can ride out short-term volatility.",
    holdings: ["Listed equities", "Sector leaders", "Regional growth stocks"],
  },
  {
    id: "specialized",
    name: "Specialized / Ethical Funds",
    tagline: "Invest in line with your values",
    goal: "Values-based or thematic goals",
    risk: "Varies",
    riskLevel: 2,
    horizon: "3 years +",
    indicativeReturn: "Varies by fund",
    description: "Shariah-compliant, ESG and thematic funds that follow defined ethical or sector mandates, managed by licensed asset managers.",
    holdings: ["Shariah-compliant assets", "ESG leaders", "Infrastructure themes"],
  },
];
