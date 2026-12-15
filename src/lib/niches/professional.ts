import type { NicheCopy } from "../types";

/** Professional services: legal, accounting, consulting, agencies. No em dashes. */
export const professional: NicheCopy = {
  key: "professional",
  priorityOptions: [
    { label: "Not enough new clients coming in", system: "marketing" },
    { label: "Inquiries wait too long for a reply", system: "leads" },
    { label: "Consultations that do not turn into engagements", system: "sales" },
    { label: "Too much of the work runs through me", system: "owner" },
    { label: "Client work feels inconsistent or behind", system: "delivery" },
    { label: "Admin, billing and document chasing eat into billable time", system: "delivery" },
    { label: "Clients leave or do not refer", system: "retention" },
    { label: "Fees, write-offs and scope creep", system: "offer" },
  ],
  volume: {
    prompt: "How many new client inquiries come in during a typical month?",
    options: ["Fewer than 10", "10 to 30", "30 to 75", "More than 75"],
    midpoints: [5, 20, 50, 100],
  },
  ticket: {
    prompt: "What is a typical new client engagement worth?",
    options: ["Under $1,000", "$1,000 to $5,000", "$5,000 to $25,000", "More than $25,000"],
    midpoints: [600, 3000, 15000, 40000],
  },
  systems: {
    owner: {
      prompt: "If you stepped away from the firm for two weeks, what would happen?",
      options: [
        "Work would stall. Every decision and client goes through me.",
        "Client work continues, but approvals and new business pile up.",
        "It runs, and I come back to a few client fires.",
        "It runs fine. Our team, processes and numbers handle it.",
      ],
      hook: "The firm runs through you.",
      bottleneckBody:
        "That caps revenue at your own hours, and a practice that depends on one person is harder to grow or sell.",
      leak: {
        formula: "Hours on work someone else could do × your billable rate",
        terms: [
          { value: "12", label: "hours a week" },
          { op: "×", value: "$250", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 12900, label: "of your time a month" },
      },
      aiEmployees: [
        { title: "Daily brief", detail: "Matters, deadlines and numbers every morning" },
        { title: "Meeting notes", detail: "Client calls turned into tasks and follow-ups" },
        { title: "Inbox triage", detail: "Only what needs a partner reaches you" },
      ],
      firstSteps: [
        "Track your week and mark what only you can do.",
        "Check five numbers every Monday: new clients, billed hours, write-offs, collections, cash.",
        "Write down how you take on, run and close an engagement.",
      ],
    },
    offer: {
      prompt: "How do clients react to your fees?",
      options: [
        "Most push back or ask for a discount.",
        "It depends on who quotes the engagement.",
        "Some push back, and we hold our fees.",
        "Fees rarely come up. Our packages and results carry them.",
      ],
      hook: "When you sell hours, clients compare you on rates.",
      bottleneckBody: "Scope creeps, write-offs grow, and your best work gets billed like your easiest.",
      leak: {
        formula: "Written-off hours × your rate + discounts to win the work",
        terms: [
          { value: "10", label: "written-off hours" },
          { op: "×", value: "$200", label: "per hour" },
          { op: "+", value: "$1,500", label: "in discounts" },
        ],
        result: { amount: 3500, label: "a month" },
      },
      aiEmployees: [
        { title: "Engagement letters", detail: "Drafted with scope and exclusions built in" },
        { title: "Scope watch", detail: "Flags out-of-scope requests in emails" },
        { title: "Fee research", detail: "What similar firms charge for similar work" },
      ],
      firstSteps: [
        "Package your most common service with a fixed fee.",
        "Write what is not included into every engagement letter.",
        "Track write-offs for one month and find the pattern.",
      ],
    },
    customer: {
      prompt: "Do you know which clients and types of work are most profitable?",
      options: [
        "Not really. We take whoever reaches out.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not go after them on purpose.",
        "Yes. It is written down and our marketing aims at them.",
      ],
      hook: "Taking every client fills the calendar with the work that pays least.",
      bottleneckBody:
        "Low-fee, high-maintenance clients eat senior time, and your positioning ends up sounding like every other firm.",
      leak: {
        formula: "Hours on low-fit clients × what those hours cost",
        terms: [
          { value: "8", label: "hours a week" },
          { op: "×", value: "$150", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 5160, label: "a month" },
      },
      aiEmployees: [
        { title: "Client tagging", detail: "Every client tagged by source, service and profit" },
        { title: "Client voice", detail: "Their exact words, pulled from calls and reviews" },
        { title: "Referral mapping", detail: "Finds who sends your best clients" },
      ],
      firstSteps: [
        "Sort last year's clients by profit, not fees billed.",
        "Write down what your top 10 clients have in common.",
        "Write a not-a-fit list and use it at intake.",
      ],
    },
    marketing: {
      prompt: "How do you know your marketing brings in clients?",
      options: [
        "Honestly, we do not.",
        "We look at website visits and likes.",
        "We know roughly how many inquiries it brings.",
        "We track consultations and signed clients by source.",
      ],
      hook: "Most firms run on referrals and hope.",
      bottleneckBody:
        "Without knowing which source brings signed clients, you cannot grow it on purpose.",
      leak: {
        formula: "Marketing spend ÷ signed clients",
        terms: [
          { value: "$3,000", label: "in marketing" },
          { op: "÷", value: "2", label: "signed clients" },
        ],
        result: { amount: 1500, label: "per signed client" },
        note: "Fine for a $10,000 engagement. Painful for a $1,200 one.",
      },
      aiEmployees: [
        { title: "Thought leadership", detail: "Articles and posts drafted from client questions" },
        { title: "Repurposing", detail: "One talk becomes a month of content" },
        { title: "Source reporting", detail: "Signed clients by source, every month" },
      ],
      firstSteps: [
        "Ask every new client how they found you, and record it.",
        "Publish one useful answer to a client question every week.",
        "Thank every referral source the week they send someone.",
      ],
    },
    leads: {
      prompt: "When a potential client calls or fills out your form, how fast do they hear back?",
      options: [
        "Days later, or it gets lost.",
        "Usually by the next business day.",
        "Same day, with an automatic reply first.",
        "Within minutes, with a consultation offered right away.",
      ],
      hook: "The inquiries already exist. They are just waiting too long.",
      bottleneckBody:
        "People often contact two or three firms at once, and the first one to respond usually gets the consultation.",
      leak: {
        formula: "Lost inquiries × consult rate × sign rate × average engagement",
        terms: [
          { value: "15", label: "lost inquiries" },
          { op: "×", value: "50%", label: "consults" },
          { op: "×", value: "40%", label: "signed" },
          { op: "×", value: "$2,500", label: "average engagement" },
        ],
        result: { amount: 7500, label: "a month" },
      },
      aiEmployees: [
        { title: "Intake assistant", detail: "Answers, qualifies and books consultations 24/7" },
        { title: "Instant reply", detail: "Every form gets a response in minutes" },
        { title: "Intake summaries", detail: "Each inquiry arrives with the facts organized" },
      ],
      firstSteps: [
        "Put every inquiry source into one list.",
        "Set a same-day response standard and measure it.",
        "Offer a consultation time in your first reply.",
      ],
    },
    sales: {
      prompt: "What happens after you send a proposal or engagement letter?",
      options: [
        "We wait for them to get back to us.",
        "We follow up when we remember.",
        "We follow up once or twice.",
        "Every proposal gets scheduled follow-up until there is an answer.",
      ],
      hook: "Most proposals never get a no. They just go quiet.",
      bottleneckBody: "Every unsigned proposal is work you already earned the chance to win.",
      leak: {
        formula: "Proposals with no follow-up × win rate × average engagement",
        terms: [
          { value: "12", label: "proposals, no follow-up" },
          { op: "×", value: "35%", label: "win rate" },
          { op: "×", value: "$4,000", label: "average engagement" },
        ],
        result: { amount: 16800, label: "left on the table" },
      },
      aiEmployees: [
        { title: "Consult prep", detail: "A brief on every prospect before the call" },
        { title: "Proposal drafts", detail: "Ready within 24 hours of the consultation" },
        { title: "Follow-up nudges", detail: "Reminders on every unsigned proposal" },
      ],
      firstSteps: [
        "List every unsigned proposal older than 7 days and follow up today.",
        "Book the review call before you send the proposal.",
        "Write down why you won or lost every proposal this month.",
      ],
    },
    delivery: {
      prompt: "How does client work get done?",
      options: [
        "Differently every time, depending on who handles it.",
        "The team knows, but it is not written down.",
        "Our main services have documented workflows.",
        "Documented, with checklists, and clients get status updates automatically.",
      ],
      hook: "When the process lives in people's heads, quality depends on who handles the file.",
      bottleneckBody: "Clients chase you for updates, and senior people redo junior work.",
      leak: {
        formula: "Hours on status updates and rework × hourly cost",
        terms: [
          { value: "15", label: "hours a week" },
          { op: "×", value: "$50", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 3225, label: "a month" },
      },
      aiEmployees: [
        { title: "Document prep", detail: "First drafts from your templates and the client file" },
        { title: "Status updates", detail: "Clients know where their work stands" },
        { title: "Team assistant", detail: "Answers how-do-we-handle-this from your playbook" },
      ],
      firstSteps: [
        "Write a checklist for your most common engagement.",
        "Send every client a status update before they ask.",
        "Track rework for a month and find the step that caused it.",
      ],
    },
    retention: {
      prompt: "What happens after an engagement ends?",
      options: [
        "Nothing. We move on to the next client.",
        "Sometimes we ask for a review or referral.",
        "We ask, and some clients come back.",
        "Reviews, referrals and ongoing services run on a system.",
      ],
      hook: "Your past clients are your warmest source of new work.",
      bottleneckBody: "An ongoing service, a review and a referral ask turn one engagement into many.",
      leak: {
        formula: "Past clients × return rate × average engagement",
        terms: [
          { value: "300", label: "past clients" },
          { op: "×", value: "5%", label: "come back" },
          { op: "×", value: "$2,000", label: "average engagement" },
        ],
        result: { amount: 30000, label: "sitting in a list nobody calls" },
      },
      aiEmployees: [
        { title: "Review requests", detail: "Sent when the engagement wraps up" },
        { title: "Annual check-ins", detail: "Reminders for renewals, filings and reviews" },
        { title: "Referral asks", detail: "Timed when clients are happiest" },
      ],
      firstSteps: [
        "Ask every client who finished this month for a review.",
        "Design one ongoing service, like a retainer or annual review.",
        "Send past clients one useful update this month.",
      ],
    },
  },
};
