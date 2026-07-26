export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  cardDescription: string;
  valuePromise: string;
  heroSubcopy: string;
  included: string[];
  whoItsFor: {
    startups: string;
    smes: string;
    corporations: string;
  };
  faqs: ServiceFaq[];
};

export const services: Service[] = [
  {
    slug: "bookkeeping",
    name: "Bookkeeping",
    shortName: "Bookkeeping",
    cardDescription:
      "Daily transaction coding, bank and card reconciliation, and books closed by the 10th of every month.",
    valuePromise: "Clean books, closed on schedule, every single month.",
    heroSubcopy:
      "We categorize every transaction, reconcile every account, and hand you a closed set of books by the 10th — so you always know where you stand.",
    included: [
      "Daily or weekly transaction categorization in QuickBooks Online or Xero",
      "Monthly bank, credit card, and loan account reconciliation",
      "Accounts payable and accounts receivable tracking",
      "Chart of accounts setup and cleanup",
      "Class and location tracking for multi-entity or multi-location businesses",
      "Monthly financial statements: P&L, balance sheet, cash flow",
      "Vendor and customer record maintenance",
      "A dedicated bookkeeper who knows your business, not a rotating queue",
    ],
    whoItsFor: {
      startups:
        "Early-stage companies that need investor-ready books without hiring an in-house controller.",
      smes: "Established small and mid-sized businesses that have outgrown spreadsheets and need a repeatable monthly close.",
      corporations:
        "Corporations that need a reliable outsourced bookkeeping layer feeding into their internal finance team.",
    },
    faqs: [
      {
        question: "Which accounting software do you work in?",
        answer:
          "QuickBooks Online and Xero are our primary platforms. If you're on desktop software or a different tool, we'll assess a migration path during onboarding.",
      },
      {
        question: "How far behind can our books be when we start?",
        answer:
          "We regularly take on clean-up engagements for books that are months or even years behind. We'll quote clean-up separately from ongoing monthly bookkeeping.",
      },
      {
        question: "Do you handle multiple bank accounts and entities?",
        answer:
          "Yes. Multi-account and multi-entity structures are priced based on transaction volume and complexity — we'll give you a fixed monthly quote after a short discovery call.",
      },
    ],
  },
  {
    slug: "accounting",
    name: "Accounting",
    shortName: "Accounting",
    cardDescription:
      "Accrual-basis financials, month-end close, and GAAP-aligned reporting you can hand straight to a lender or investor.",
    valuePromise: "Accrual-accurate financials you can defend to any lender or investor.",
    heroSubcopy:
      "Beyond bookkeeping: we manage your full month-end close, accrual adjustments, and financial reporting so your numbers hold up under diligence.",
    included: [
      "Month-end and year-end close management",
      "Accrual-basis adjusting journal entries",
      "Revenue recognition per ASC 606 for SaaS and services businesses",
      "Fixed asset schedules and depreciation tracking",
      "Prepaid expense and deferred revenue schedules",
      "Inter-company eliminations for multi-entity groups",
      "GAAP-aligned financial statement preparation",
      "Audit and due-diligence support with organized supporting schedules",
    ],
    whoItsFor: {
      startups:
        "Venture-backed startups that need accrual financials for board reporting and fundraising due diligence.",
      smes: "SMEs preparing for a bank loan, SBA application, or line-of-credit renewal that requires GAAP financials.",
      corporations:
        "Corporations that need a second set of eyes on close quality, technical accounting positions, or consolidations.",
    },
    faqs: [
      {
        question: "Do you convert cash-basis books to accrual?",
        answer:
          "Yes, this is one of our most common engagements. We build the accrual adjustments on top of your existing bookkeeping and reconcile the two views monthly.",
      },
      {
        question: "Can you support a specific revenue recognition standard?",
        answer:
          "We regularly apply ASC 606 for subscription, services, and milestone-based revenue models. Tell us your revenue structure during onboarding and we'll confirm the right treatment.",
      },
      {
        question: "Will you work directly with our auditors?",
        answer:
          "Yes. We prepare audit-ready schedules and can join calls with your external auditors or diligence team as needed.",
      },
    ],
  },
  {
    slug: "payroll",
    name: "Payroll",
    shortName: "Payroll",
    cardDescription:
      "Multi-state payroll runs, W-2 and 1099 filing, and quarterly 941s — processed on time, every time.",
    valuePromise: "Payroll that runs on time, files correctly, and never surprises your team.",
    heroSubcopy:
      "From offer letter to W-2: we run payroll, withhold and remit the right taxes, and keep you compliant across every state you operate in.",
    included: [
      "Weekly, bi-weekly, or semi-monthly payroll processing",
      "Multi-state payroll runs and state tax registration guidance",
      "W-2 preparation and year-end distribution",
      "1099-NEC preparation and filing for contractors",
      "Quarterly Form 941 preparation and filing",
      "Federal and state payroll tax deposits",
      "New hire onboarding and state new-hire reporting",
      "PTO accrual tracking and benefits deduction setup",
    ],
    whoItsFor: {
      startups:
        "Startups hiring their first employees and contractors who need payroll set up correctly from day one.",
      smes: "SMEs running payroll across multiple states that need to stay ahead of shifting state withholding rules.",
      corporations:
        "Corporations that want payroll processing and tax filing managed outside their internal HR function.",
    },
    faqs: [
      {
        question: "Can you handle payroll across multiple states?",
        answer:
          "Yes. We manage multi-state withholding, registrations, and filings, and flag new state obligations as soon as you hire in a new location.",
      },
      {
        question: "Do you also handle contractor payments and 1099s?",
        answer:
          "Yes. We track contractor payments throughout the year and prepare and file 1099-NEC forms at year-end.",
      },
      {
        question: "What payroll platforms do you use?",
        answer:
          "We work primarily in Gusto and QuickBooks Payroll. If you're already on ADP or Paychex, we can operate within your existing platform.",
      },
    ],
  },
  {
    slug: "tax",
    name: "Tax Preparation & Planning",
    shortName: "Tax",
    cardDescription:
      "Federal and state business returns, quarterly estimates, and proactive planning to keep more of what you earn.",
    valuePromise: "Returns filed on time, taxes planned for — not just calculated after the fact.",
    heroSubcopy:
      "We prepare your federal and state returns and, just as important, plan ahead of year-end so there are no surprises when you file.",
    included: [
      "Federal business tax return preparation (Forms 1120, 1120-S, 1065)",
      "State and local business tax return filing across all registered states",
      "Quarterly estimated tax calculations and payment reminders",
      "Entity structure review (LLC, S-corp, C-corp) for tax efficiency",
      "Year-end tax planning sessions before your fiscal year closes",
      "R&D tax credit and other available credit identification",
      "Owner and shareholder K-1 preparation",
      "IRS and state notice response support",
    ],
    whoItsFor: {
      startups:
        "Startups that need R&D credit evaluation, entity structure guidance, and clean K-1s for investors.",
      smes: "SMEs that want quarterly estimates handled proactively instead of a scramble every April.",
      corporations:
        "Corporations with multi-state filing obligations and shareholders who need timely, accurate K-1s.",
    },
    faqs: [
      {
        question: "Do you handle both federal and state filings?",
        answer:
          "Yes, we prepare and file federal returns along with every state and local return your business is registered in.",
      },
      {
        question: "When should we start year-end tax planning?",
        answer:
          "We recommend a planning session in October or November, while there's still time to act before your fiscal year closes — not after.",
      },
      {
        question: "Can you help decide between LLC, S-corp, and C-corp status?",
        answer:
          "Yes. We review your income, growth plans, and ownership structure and lay out the tax trade-offs of each entity type.",
      },
    ],
  },
  {
    slug: "financial-management",
    name: "Financial Management",
    shortName: "Financial Management",
    cardDescription:
      "Fractional CFO support: forecasting, budgeting, and board-ready reporting without a full-time hire.",
    valuePromise: "Senior financial judgment, on demand, without a full-time CFO salary.",
    heroSubcopy:
      "We step in as your fractional CFO — building forecasts, running budget-to-actual reviews, and giving you a clear read on cash and runway.",
    included: [
      "13-week and annual cash flow forecasting",
      "Budget creation and monthly budget-to-actual variance review",
      "Board deck and investor update preparation",
      "KPI dashboard design tied to your operating model",
      "Fundraise and debt-raise financial modeling support",
      "Pricing and unit economics analysis",
      "Scenario planning for hiring, expansion, or cost cuts",
      "Monthly strategy call with your leadership team",
    ],
    whoItsFor: {
      startups:
        "Startups that need runway modeling and investor-ready reporting between funding rounds.",
      smes: "SMEs making a major decision — a hire, a loan, a new location — who need the numbers modeled out first.",
      corporations:
        "Corporations that want fractional CFO-level analysis for a division or project without adding headcount.",
    },
    faqs: [
      {
        question: "How is this different from your accounting service?",
        answer:
          "Accounting tells you what happened. Financial management tells you what's likely to happen next and what to do about it — forecasting, scenario planning, and strategic reporting.",
      },
      {
        question: "Can we start with a single project instead of ongoing support?",
        answer:
          "Yes. Fundraise modeling, a one-time budget build, or a pricing analysis can all be scoped as standalone projects before committing to ongoing fractional CFO support.",
      },
      {
        question: "Will we work with Mehmood directly?",
        answer:
          "Financial management engagements are led directly by our Founder & Principal, Mehmood Khan, alongside the analyst supporting your account.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
