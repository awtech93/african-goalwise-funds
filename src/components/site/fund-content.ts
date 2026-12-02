import image0 from "@/assets/fund-money-market.jpg.asset.json";
import image1 from "@/assets/fund-equity.jpg.asset.json";
import image2 from "@/assets/fund-bond.jpg.asset.json";
import image3 from "@/assets/fund-real-estate.jpg.asset.json";

export const FUND_PAGES = [
{
  "id": "money-market",
  "title": "Money Market Funds",
  "tagline": "A steadier home for near-term money.",
  "intro": "Short-term debt investments focused on capital preservation, income and access — without a promise of guaranteed capital.",
  "imageAlt": "An African woman reviewing her savings at home",
  "focus": "Preservation & income",
  "horizon": "Shorter-term needs",
  "access": "Check settlement times",
  "mechanism": "Your money is pooled with other investors to buy short-term instruments such as treasury bills, bank deposits and eligible corporate debt. The manager spreads exposure across issuers within the fund mandate.",
  "returns": "Interest earned on the holdings contributes to returns after fees. Yields can change with short-term interest rates; distributions and reinvestment depend on the fund.",
  "riskSummary": "Usually less volatile than equity funds, but not risk-free.",
  "risks": [
    "An issuer or bank may fail to meet its obligations.",
    "Falling interest rates can reduce income; inflation can erode purchasing power.",
    "Withdrawals can take time or face restrictions in stressed markets."
  ],
  "description": "Short-term debt investments focused on capital preservation, income and access — without a promise of guaranteed capital.",
  "to": "/funds/money-market",
  "goals": [
    {
      "title": "Project Goals",
      "to": "/goals/project",
      "text": "May help prepare for a nearer-term project when the withdrawal terms suit its deadline."
    },
    {
      "title": "Children Goals",
      "to": "/goals/children",
      "text": "May hold money for upcoming school fees rather than expose it to equity swings."
    },
    {
      "title": "Retirement Goal",
      "to": "/goals/retirement",
      "text": "May support near-term spending reserves, but alone may offer limited long-term growth."
    },
    {
      "title": "Emergency Goal",
      "to": "/goals/emergency",
      "text": "May form part of a reserve if access terms are suitable. Keep cash available for urgent expenses."
    }
  ]
,
  "image": image0.url
},
{
  "id": "equity",
  "title": "Equity Mutual Funds",
  "tagline": "Own a share of Africa’s growth.",
  "intro": "Diversified exposure to publicly listed companies, built for investors who can give growth time and accept market ups and downs.",
  "imageAlt": "A modern African business district with office towers",
  "focus": "Long-term growth",
  "horizon": "Longer-term goals",
  "access": "Prices move with markets",
  "mechanism": "The fund buys shares in publicly listed companies according to its mandate. One investment gives you exposure to several businesses rather than relying on a single company. Diversification reduces concentration, not all risk.",
  "returns": "Returns come from changes in share prices and any dividends, after fees. Reinvested income can compound over time, but prices and dividends can fall.",
  "riskSummary": "Higher market volatility; substantial losses are possible.",
  "risks": [
    "Company results, economic conditions and political events can drive prices down.",
    "Sector or country concentration can amplify losses despite diversification.",
    "Currency movements and thinly traded markets can affect value and access."
  ],
  "description": "Diversified exposure to publicly listed companies, built for investors who can give growth time and accept market ups and downs.",
  "to": "/funds/equity",
  "goals": [
    {
      "title": "Project Goals",
      "to": "/goals/project",
      "text": "May support a distant project if the date is flexible and you can tolerate losses along the way."
    },
    {
      "title": "Children Goals",
      "to": "/goals/children",
      "text": "May contribute to a long-term education portfolio; review exposure as fees draw closer."
    },
    {
      "title": "Retirement Goal",
      "to": "/goals/retirement",
      "text": "May provide a growth component while retirement is distant, with reviews as needs change."
    },
    {
      "title": "Emergency Goal",
      "to": "/goals/emergency",
      "text": "Generally unsuitable for an urgent reserve: a market fall may coincide with your need for cash."
    }
  ]
,
  "image": image1.url
},
{
  "id": "bond",
  "title": "Bond Mutual Funds",
  "tagline": "Put lending to work for your goals.",
  "intro": "A professionally managed portfolio of government and corporate debt, seeking income with a different risk profile from shares.",
  "imageAlt": "A modern bridge and city along an African river",
  "focus": "Income & diversification",
  "horizon": "Depends on bond duration",
  "access": "Fund value can fluctuate",
  "mechanism": "Buying a bond means lending to an issuer. A bond fund pools investors’ money across government or corporate bonds with different maturities and credit qualities, within its mandate.",
  "returns": "Coupon interest and changes in bond prices contribute to returns after fees. Unlike holding one bond to maturity, a bond fund has a changing portfolio and does not promise to repay your investment on a fixed date.",
  "riskSummary": "Risk varies with maturity, credit quality and currency.",
  "risks": [
    "Bond prices generally fall when interest rates rise; longer-duration bonds are more sensitive.",
    "Government or corporate issuers can default or suffer credit downgrades.",
    "Inflation, currency changes and limited market liquidity can reduce real returns."
  ],
  "description": "A professionally managed portfolio of government and corporate debt, seeking income with a different risk profile from shares.",
  "to": "/funds/bond",
  "goals": [
    {
      "title": "Project Goals",
      "to": "/goals/project",
      "text": "May support a planned project if duration and withdrawal terms fit the time remaining."
    },
    {
      "title": "Children Goals",
      "to": "/goals/children",
      "text": "May provide an income-oriented component alongside other funds for future education costs."
    },
    {
      "title": "Retirement Goal",
      "to": "/goals/retirement",
      "text": "May diversify a retirement portfolio or support income needs, without guaranteeing payments."
    },
    {
      "title": "Emergency Goal",
      "to": "/goals/emergency",
      "text": "Long-duration or lower-quality bond funds are generally unsuitable for urgent reserves."
    }
  ]
,
  "image": image2.url
},
{
  "id": "real-estate",
  "title": "Real Estate Mutual Funds",
  "tagline": "Invest in property. Not property management.",
  "intro": "Pooled access to property-related investments, seeking income and long-term growth without buying a building yourself.",
  "imageAlt": "Contemporary residential and commercial buildings in an African neighbourhood",
  "focus": "Property income & growth",
  "horizon": "Longer-term commitment",
  "access": "Liquidity varies widely",
  "mechanism": "Depending on its mandate, the fund may hold properties, listed property companies or real estate investment trusts. You own fund units, not a particular apartment or building. Read the holdings to understand your actual exposure.",
  "returns": "Rental income or dividends and changes in property or security values can contribute to returns after fees. Maintenance, financing costs and vacancies affect income; distributions are not guaranteed.",
  "riskSummary": "Property cycles and liquidity can create significant risk.",
  "risks": [
    "Vacancies, unpaid rent and operating costs can reduce property income.",
    "Higher financing costs and falling valuations can lower fund value.",
    "Direct property can be hard to sell; listed property securities can be highly volatile."
  ],
  "description": "Pooled access to property-related investments, seeking income and long-term growth without buying a building yourself.",
  "to": "/funds/real-estate",
  "goals": [
    {
      "title": "Project Goals",
      "to": "/goals/project",
      "text": "May diversify a distant project portfolio, but avoid relying on it for a fixed near-term payment."
    },
    {
      "title": "Children Goals",
      "to": "/goals/children",
      "text": "May complement a long-term education plan when liquidity and risk fit your circumstances."
    },
    {
      "title": "Retirement Goal",
      "to": "/goals/retirement",
      "text": "May add property exposure to a long-term retirement portfolio; income remains variable."
    },
    {
      "title": "Emergency Goal",
      "to": "/goals/emergency",
      "text": "Generally unsuitable for urgent reserves, especially where redemption is restricted."
    }
  ]
,
  "image": image3.url
}
] as const;

export type FundPageContent = (typeof FUND_PAGES)[number];

export function fundPageHead(fund: FundPageContent) {
 const title = `${fund.title} — Alpha Wolf Goals`;
 const url = `https://african-goalwise-funds.lovable.app${fund.to}`;
 return { meta: [
 { title },
 { name: "description", content: fund.description },
 { property: "og:title", content: title },
 { property: "og:description", content: fund.description },
 { property: "og:type", content: "website" },
 { property: "og:url", content: url },
 { name: "twitter:card", content: "summary_large_image" },
 ], links: [{ rel: "canonical", href: url }] };
}
