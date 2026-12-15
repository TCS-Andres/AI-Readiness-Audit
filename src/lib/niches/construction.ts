import type { NicheCopy } from "../types";

/**
 * Construction: general contractors, builders, remodelers, specialty subcontractors.
 * Separate from home services, which covers service-call trades. No em dashes.
 */
export const construction: NicheCopy = {
  key: "construction",
  priorityOptions: [
    { label: "Not enough bids or projects in the pipeline", system: "marketing" },
    { label: "Inquiries and bid invites slip through the cracks", system: "leads" },
    { label: "Bids that never turn into signed contracts", system: "sales" },
    { label: "Every project still runs through me", system: "owner" },
    { label: "Projects run late or over budget", system: "delivery" },
    { label: "Office admin and paperwork pile up: permits, pay apps, invoices", system: "delivery" },
    { label: "Past clients and GCs do not send repeat work", system: "retention" },
    { label: "Change orders and thin margins", system: "offer" },
  ],
  volume: {
    prompt: "How many new project inquiries and bid invites come in during a typical month?",
    options: ["Fewer than 10", "10 to 25", "25 to 60", "More than 60"],
    midpoints: [5, 18, 42, 80],
  },
  ticket: {
    prompt: "What is your average project worth?",
    options: ["Under $25,000", "$25,000 to $100,000", "$100,000 to $500,000", "More than $500,000"],
    midpoints: [15000, 60000, 300000, 750000],
  },
  systems: {
    owner: {
      prompt: "If you stepped away from your projects and the office for two weeks, what would happen?",
      options: [
        "Projects stall. Every decision, sub and client call comes to me.",
        "Crews keep working, but bids, approvals and problems pile up.",
        "It runs, and I come back to a few fires.",
        "It runs fine. My project managers and our numbers handle it.",
      ],
      hook: "Every bid, decision and jobsite problem still runs through you.",
      bottleneckBody:
        "That caps how many projects you can run at once, and buyers pay more for a company that runs without its owner.",
      leak: {
        formula: "Hours on work a PM or the office could handle × what your hour is worth",
        terms: [
          { value: "20", label: "hours a week" },
          { op: "×", value: "$125", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 10750, label: "a month" },
      },
      aiEmployees: [
        { title: "Morning brief", detail: "Projects, crews and cash on one screen" },
        { title: "Site meeting notes", detail: "Walkthroughs turned into tasks and RFIs" },
        { title: "Office triage", detail: "Only the calls that need you reach you" },
      ],
      firstSteps: [
        "List what only you can do, and what a project manager could take.",
        "Check five numbers every Monday: backlog, bids out, win rate, margin by project, cash.",
        "Write down how a project moves from signed contract to final payment.",
      ],
    },
    offer: {
      prompt: "How do clients react to your bids and change orders?",
      options: [
        "Most push back, and we eat change orders to keep the peace.",
        "It depends on who wrote the bid.",
        "Some push back, and we hold our price.",
        "Price rarely comes up. Our scope, schedule and track record carry it.",
      ],
      hook: "When scope is loose, change orders turn into free work.",
      bottleneckBody: "Every unbilled extra comes straight out of a margin that was thin to begin with.",
      leak: {
        formula: "Unbilled change orders + discounts to win the bid",
        terms: [
          { value: "$4,500", label: "unbilled change orders" },
          { op: "+", value: "$3,000", label: "bid discounts" },
        ],
        result: { amount: 7500, label: "a month" },
      },
      aiEmployees: [
        { title: "Bid drafts", detail: "Scope, exclusions and allowances built in" },
        { title: "Change order catcher", detail: "Flags extra work in site notes, texts and emails" },
        { title: "Cost check", detail: "Compares new bids against your past project costs" },
      ],
      firstSteps: [
        "Add an exclusions and allowances section to every bid.",
        "Set a change order rule: no extra work starts without a signature.",
        "Compare bid vs. actual margin on your last five projects.",
      ],
    },
    customer: {
      prompt: "Do you know which project types and clients make you the most money?",
      options: [
        "Not really. We bid on whatever comes in.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not go after them on purpose.",
        "Yes. We know our best project types and clients and go after them.",
      ],
      hook: "Bidding on everything fills the pipeline with the projects that pay least.",
      bottleneckBody:
        "Estimating time is expensive, and low-margin projects tie up the crews you need for the good ones.",
      leak: {
        formula: "Hours estimating projects you rarely win × what those hours cost",
        terms: [
          { value: "16", label: "estimating hours a week" },
          { op: "×", value: "$75", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 5160, label: "a month" },
      },
      aiEmployees: [
        { title: "Project tagging", detail: "Every project tagged by type, client and margin" },
        { title: "Bid filter", detail: "Scores bid invites against your best projects" },
        { title: "Client research", detail: "Finds owners and GCs like your best clients" },
      ],
      firstSteps: [
        "Sort your last 20 projects by margin, not size.",
        "Write down what your five best projects had in common.",
        "Set go or no-go rules for which bids you chase.",
      ],
    },
    marketing: {
      prompt: "How do you know where your best projects come from?",
      options: [
        "Honestly, we do not know.",
        "We look at website visits and likes.",
        "We know roughly which sources send inquiries.",
        "We track signed contracts and cost per project by source.",
      ],
      hook: "Most builders run on word of mouth and hope it keeps coming.",
      bottleneckBody:
        "Without knowing which source signs projects, you cannot grow it on purpose, and slow seasons catch you by surprise.",
      leak: {
        formula: "Marketing spend ÷ signed projects",
        terms: [
          { value: "$5,000", label: "in marketing" },
          { op: "÷", value: "2", label: "signed projects" },
        ],
        result: { amount: 2500, label: "per signed project" },
        note: "Fine on a $150,000 project. Painful if most of those leads were never a fit.",
      },
      aiEmployees: [
        { title: "Project showcases", detail: "Finished projects turned into posts and case studies" },
        { title: "Bid board watch", detail: "Finds public and private bids that fit you" },
        { title: "Source reporting", detail: "Signed projects by source, every month" },
      ],
      firstSteps: [
        "Ask every new client how they found you, and record it.",
        "Turn your last three projects into before and after posts.",
        "Thank every referral source the week they send a project.",
      ],
    },
    leads: {
      prompt: "When a new project inquiry or bid invite comes in, how fast does someone respond?",
      options: [
        "Days later, or it gets lost.",
        "Usually within a few days.",
        "Same day, with an automatic reply first.",
        "Within hours, with a site visit or call offered right away.",
      ],
      hook: "The inquiries already exist. They are just waiting too long.",
      bottleneckBody:
        "Owners and GCs reach out to several builders at once, and a slow reply looks like a slow project.",
      leak: {
        formula: "Lost inquiries × close rate × average project margin",
        terms: [
          { value: "6", label: "lost inquiries" },
          { op: "×", value: "20%", label: "would close" },
          { op: "×", value: "$12,000", label: "average margin" },
        ],
        result: { amount: 14400, label: "a month" },
      },
      aiEmployees: [
        { title: "Intake assistant", detail: "Answers, qualifies and books site visits" },
        { title: "Instant reply", detail: "Every inquiry gets a response within minutes" },
        { title: "Inquiry summaries", detail: "Scope, budget and timeline organized for you" },
      ],
      firstSteps: [
        "Put every inquiry and bid invite into one list.",
        "Set a same-day response standard and measure it.",
        "Offer a site visit or call time in your first reply.",
      ],
    },
    sales: {
      prompt: "What happens after you submit a bid or proposal?",
      options: [
        "We wait to hear back.",
        "We follow up when we remember.",
        "We follow up once or twice.",
        "Every bid gets scheduled follow-up until there is a decision.",
      ],
      hook: "Most bids never get a no. They just go quiet.",
      bottleneckBody: "Every bid without a follow-up is estimating time you already paid for.",
      leak: {
        formula: "Bids with no follow-up × win rate × average project margin",
        terms: [
          { value: "8", label: "bids, no follow-up" },
          { op: "×", value: "15%", label: "win rate" },
          { op: "×", value: "$15,000", label: "average margin" },
        ],
        result: { amount: 18000, label: "left on the table" },
      },
      aiEmployees: [
        { title: "Bid follow-up", detail: "Reminders until there is a decision" },
        { title: "Proposal drafts", detail: "Scope, schedule and pricing from your estimate" },
        { title: "Win-loss notes", detail: "Tracks why each bid was won or lost" },
      ],
      firstSteps: [
        "Follow up today on every open bid older than 7 days.",
        "Ask for a decision date when you submit each bid.",
        "Write down why you won or lost every bid this month.",
      ],
    },
    delivery: {
      prompt: "How do projects run from start to closeout?",
      options: [
        "Differently every time, depending on the PM or crew.",
        "The team knows the steps, but nothing is written down.",
        "Our main project types have checklists.",
        "Documented checklists, and clients get progress updates automatically.",
      ],
      hook: "When the process lives in people's heads, schedules slip and punch lists drag on.",
      bottleneckBody:
        "Clients chase you for updates, permits and pay apps pile up in the office, and rework eats the margin.",
      leak: {
        formula: "Hours on status calls, paperwork and rework × hourly cost + schedule overruns",
        terms: [
          { value: "24", label: "hours on calls, paperwork and rework" },
          { op: "×", value: "$45", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
          { op: "+", value: "$2,500", label: "in overruns" },
        ],
        result: { amount: 7144, label: "a month" },
      },
      aiEmployees: [
        { title: "Daily logs", detail: "Site notes turned into reports clients see every week" },
        { title: "Paperwork assistant", detail: "Pay apps, invoices and lien waivers drafted and tracked" },
        { title: "Sub coordination", detail: "Reminders and schedule changes sent automatically" },
      ],
      firstSteps: [
        "Write a checklist for your most common project type.",
        "Send every client a weekly progress update.",
        "Time the office paperwork for one week: permits, pay apps, invoices, lien waivers.",
      ],
    },
    retention: {
      prompt: "What happens after a project is finished?",
      options: [
        "Nothing. We move on to the next one.",
        "Sometimes we ask for a review or referral.",
        "We stay in touch with some past clients and GCs.",
        "Reviews, warranty check-ins and repeat work run on a system.",
      ],
      hook: "Your past clients and GCs are your best source of the next project.",
      bottleneckBody:
        "A warranty check-in, a review and a referral ask turn one project into a relationship.",
      leak: {
        formula: "Past clients × repeat or referral rate × average project margin",
        terms: [
          { value: "150", label: "past clients" },
          { op: "×", value: "4%", label: "repeat or refer" },
          { op: "×", value: "$20,000", label: "average margin" },
        ],
        result: { amount: 120000, label: "a year" },
      },
      aiEmployees: [
        { title: "Warranty check-ins", detail: "Reminders at 30 days and 11 months" },
        { title: "Review requests", detail: "Sent at project closeout" },
        { title: "Repeat work asks", detail: "Timed for when clients plan their next project" },
      ],
      firstSteps: [
        "Ask every client from your last three projects for a review.",
        "Schedule an 11-month warranty walkthrough for every recent project.",
        "Call five past clients or GCs this month.",
      ],
    },
  },
};
