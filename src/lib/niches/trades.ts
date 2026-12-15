import type { NicheCopy } from "../types";

/** Home services and trades: HVAC, plumbing, roofing, landscaping, cleaning, construction. No em dashes. */
export const trades: NicheCopy = {
  key: "trades",
  priorityOptions: [
    { label: "Not enough jobs coming in", system: "marketing" },
    { label: "Missed calls and slow callbacks", system: "leads" },
    { label: "Estimates that never turn into jobs", system: "sales" },
    { label: "I am still running every job myself", system: "owner" },
    { label: "Scheduling and crews feel chaotic", system: "delivery" },
    { label: "Invoicing, paperwork and office admin pile up after hours", system: "delivery" },
    { label: "Customers do not call us for the next job", system: "retention" },
    { label: "Jobs that end up with thin margins", system: "offer" },
  ],
  volume: {
    prompt: "How many calls and estimate requests come in during a typical month?",
    options: ["Fewer than 25", "25 to 75", "75 to 200", "More than 200"],
    midpoints: [15, 50, 135, 275],
  },
  ticket: {
    prompt: "What is your average job worth?",
    options: ["Under $500", "$500 to $2,000", "$2,000 to $10,000", "More than $10,000"],
    midpoints: [300, 1250, 6000, 15000],
  },
  systems: {
    owner: {
      prompt: "If you were off the job sites and out of the office for two weeks, what would happen?",
      options: [
        "Everything stops. Crews and customers call me for everything.",
        "Jobs keep moving, but estimates and decisions pile up.",
        "It runs, and I come back to a few problems.",
        "It runs fine. My office and crew leads handle it, and I see the numbers.",
      ],
      hook: "Every estimate, decision and fire still routes through you.",
      bottleneckBody:
        "That caps the company at your calendar, and buyers pay more for a company that runs without its owner on the truck.",
      leak: {
        formula: "Hours on work a crew lead or the office could handle × what your hour is worth",
        terms: [
          { value: "20", label: "hours a week" },
          { op: "×", value: "$100", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 8600, label: "a month" },
      },
      aiEmployees: [
        { title: "Morning brief", detail: "Today's jobs, crews and numbers on one screen" },
        { title: "Job notes", detail: "Site calls turned into tasks automatically" },
        { title: "Office triage", detail: "Only the calls that need you reach you" },
      ],
      firstSteps: [
        "List what only you can do, and what a crew lead could take.",
        "Check five numbers every Monday: booked jobs, revenue, close rate, callbacks, cash.",
        "Write down how you quote, schedule and finish a job.",
      ],
    },
    offer: {
      prompt: "How do homeowners react when they see your estimate?",
      options: [
        "Most push back or shop us against cheaper quotes.",
        "It depends on who wrote the estimate.",
        "Some push back, and we hold our price.",
        "Price rarely comes up. Our options and reviews carry it.",
      ],
      hook: "When every estimate is one price, homeowners compare you on price alone.",
      bottleneckBody: "Change orders get eaten and add-ons get thrown in for free.",
      leak: {
        formula: "Unbilled extras × your labor rate + discounts to win the job",
        terms: [
          { value: "14", label: "unbilled hours" },
          { op: "×", value: "$85", label: "per hour" },
          { op: "+", value: "$2,200", label: "in discounts" },
        ],
        result: { amount: 3390, label: "a month" },
      },
      aiEmployees: [
        { title: "Estimate drafts", detail: "Good, better and best options from your site notes" },
        { title: "Change order catcher", detail: "Flags extra work in job notes and texts" },
        { title: "Price check", detail: "What others in your area charge" },
      ],
      firstSteps: [
        "Turn your top service into good, better and best options.",
        "Add a not-included line to every estimate.",
        "Write a change order rule and share it with every crew lead.",
      ],
    },
    customer: {
      prompt: "Do you know which jobs and neighborhoods make you the most money?",
      options: [
        "Not really. We take every job that calls.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not go after them on purpose.",
        "Yes. We know our best job types and zip codes and target them.",
      ],
      hook: "Taking every job fills the schedule with the ones that pay least.",
      bottleneckBody:
        "Small, far-away jobs eat drive time, and your marketing ends up sounding like everyone else's.",
      leak: {
        formula: "Hours on low-margin jobs × what those hours cost",
        terms: [
          { value: "12", label: "hours a week" },
          { op: "×", value: "$70", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 3612, label: "a month" },
      },
      aiEmployees: [
        { title: "Job tagging", detail: "Every job tagged by type, zip code and margin" },
        { title: "Review mining", detail: "Your best customers' exact words, from reviews" },
        { title: "Neighborhood targeting", detail: "Finds homes that look like your best jobs" },
      ],
      firstSteps: [
        "Sort last year's jobs by profit, not revenue.",
        "Map your top 20 jobs by zip code and job type.",
        "Set a minimum job size and share it with whoever answers the phone.",
      ],
    },
    marketing: {
      prompt: "How do you know which marketing actually books jobs?",
      options: [
        "Honestly, we do not know.",
        "We look at clicks, views and likes.",
        "We know roughly how many calls it brings.",
        "We track booked jobs and cost per job by source.",
      ],
      hook: "If you cannot see which source books jobs, you are paying for guesses.",
      bottleneckBody:
        "Lead sites, ads and mailers all take the credit, and the budget goes to whoever sends the biggest bill.",
      leak: {
        formula: "Marketing spend ÷ booked jobs",
        terms: [
          { value: "$4,000", label: "in marketing" },
          { op: "÷", value: "5", label: "booked jobs" },
        ],
        result: { amount: 800, label: "per booked job" },
        note: "That loses money if your average job profit is under $800.",
      },
      aiEmployees: [
        { title: "Job photo content", detail: "Turns finished jobs into posts" },
        { title: "Source reporting", detail: "Booked jobs by source, every month" },
        { title: "Local search upkeep", detail: "Keeps your Google profile fresh and answered" },
      ],
      firstSteps: [
        "Ask every caller how they heard about you, and write it down.",
        "Post one finished job with photos every week.",
        "Compare cost per booked job across your top three sources.",
      ],
    },
    leads: {
      prompt: "What happens when a homeowner calls after hours or while your team is on a job?",
      options: [
        "It goes to voicemail, or nothing happens.",
        "We call some of them back the next day.",
        "They get an automatic text, and we call back later.",
        "Every call gets answered or texted back right away and booked.",
      ],
      hook: "The calls are already coming in. They are just not getting answered fast enough.",
      bottleneckBody:
        "Homeowners call the next company on the list, and the first one to answer usually gets the job.",
      leak: {
        formula: "Missed calls × booking rate × close rate × average job",
        terms: [
          { value: "40", label: "missed calls" },
          { op: "×", value: "50%", label: "booked" },
          { op: "×", value: "40%", label: "closed" },
          { op: "×", value: "$800", label: "average job" },
        ],
        result: { amount: 6400, label: "a month" },
      },
      aiEmployees: [
        { title: "AI receptionist", detail: "Answers after hours, weekends and overflow" },
        { title: "Missed-call text back", detail: "Texts the homeowner within seconds" },
        { title: "Booking assistant", detail: "Puts the estimate on the calendar" },
      ],
      firstSteps: [
        "Count your missed calls for one week.",
        "Turn on a text back for every missed call.",
        "Give every open lead a next step and a date.",
      ],
    },
    sales: {
      prompt: "What happens after you send an estimate?",
      options: [
        "We wait for the homeowner to call back.",
        "We follow up when we remember.",
        "We follow up once or twice.",
        "Every estimate gets scheduled follow-up until there is a yes or no.",
      ],
      hook: "Most estimates never get a no. They just go quiet.",
      bottleneckBody: "Every estimate without a follow-up is a job you already drove out to win.",
      leak: {
        formula: "Estimates with no follow-up × close rate × average job",
        terms: [
          { value: "25", label: "estimates, no follow-up" },
          { op: "×", value: "30%", label: "close rate" },
          { op: "×", value: "$2,400", label: "average job" },
        ],
        result: { amount: 18000, label: "left on the table" },
      },
      aiEmployees: [
        { title: "Estimate follow-up", detail: "Texts and emails until there is an answer" },
        { title: "Same-day estimates", detail: "Drafted from your site visit notes" },
        { title: "Financing nudge", detail: "Offers payment options on big jobs" },
      ],
      firstSteps: [
        "List every open estimate older than 7 days and call today.",
        "Send estimates the same day as the visit.",
        "Write down why you won or lost every estimate this month.",
      ],
    },
    delivery: {
      prompt: "How do jobs get scheduled and done?",
      options: [
        "Differently every time, depending on the crew.",
        "Crews know the drill, but nothing is written down.",
        "Our main jobs have checklists.",
        "Checklists for every job, and customers get updates automatically.",
      ],
      hook: "When the process lives in your crews' heads, quality depends on who shows up.",
      bottleneckBody:
        "The office loses hours to when-are-you-coming calls, invoices wait until after hours, and callbacks eat your margin.",
      leak: {
        formula: "Office hours on scheduling calls and paperwork × hourly cost + callback costs",
        terms: [
          { value: "24", label: "office hours on calls and paperwork" },
          { op: "×", value: "$25", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
          { op: "+", value: "$1,500", label: "in callbacks" },
        ],
        result: { amount: 4080, label: "a month" },
      },
      aiEmployees: [
        { title: "Customer texts", detail: "Day-before reminders and on-my-way alerts" },
        { title: "Invoicing assistant", detail: "Invoices sent from the job notes when the job is done" },
        { title: "Crew assistant", detail: "Answers how-do-we-do-this from your checklists" },
      ],
      firstSteps: [
        "Write a checklist for your most common job.",
        "Text every customer the day before and when the crew is on the way.",
        "Send every invoice the same day the job is finished.",
      ],
    },
    retention: {
      prompt: "What happens after a job is finished?",
      options: [
        "Nothing. We move on to the next one.",
        "Sometimes we ask for a review.",
        "We ask for reviews, and some customers call us again.",
        "Reviews, maintenance plans and repeat jobs run on a system.",
      ],
      hook: "Your past customers are the warmest list you have.",
      bottleneckBody: "A maintenance plan, a review and a referral ask turn one job into many.",
      leak: {
        formula: "Past customers × return rate × average job",
        terms: [
          { value: "1,500", label: "past customers" },
          { op: "×", value: "4%", label: "come back" },
          { op: "×", value: "$450", label: "average job" },
        ],
        result: { amount: 27000, label: "sitting in a list nobody calls" },
      },
      aiEmployees: [
        { title: "Review requests", detail: "Sent the moment the job is done" },
        { title: "Maintenance reminders", detail: "Seasonal tune-ups booked automatically" },
        { title: "Reactivation", detail: "Brings past customers back for the next job" },
      ],
      firstSteps: [
        "Ask every customer from this week for a Google review.",
        "Design one maintenance plan or seasonal service.",
        "Send your past customer list one useful seasonal tip.",
      ],
    },
  },
};
