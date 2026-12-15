import type { NicheCopy } from "../types";

/** Used for "Something else". Industry-neutral wording. No em dashes. */
export const general: NicheCopy = {
  key: "general",
  priorityOptions: [
    { label: "Not enough new leads coming in", system: "marketing" },
    { label: "Leads slip through the cracks", system: "leads" },
    { label: "Too many quotes that never close", system: "sales" },
    { label: "The day-to-day work buries me", system: "owner" },
    { label: "Operations feel messy and inconsistent", system: "delivery" },
    { label: "Admin and paperwork take over the week, and nothing is organized", system: "delivery" },
    { label: "Customers do not come back or refer", system: "retention" },
    { label: "Pricing and profit margins", system: "offer" },
  ],
  volume: {
    prompt: "How many new inquiries do you get in a typical month?",
    options: ["Fewer than 20", "20 to 50", "50 to 150", "More than 150"],
    midpoints: [10, 35, 100, 200],
  },
  ticket: {
    prompt: "What is an average sale or job worth to you?",
    options: ["Under $500", "$500 to $2,000", "$2,000 to $10,000", "More than $10,000"],
    midpoints: [300, 1250, 6000, 15000],
  },
  systems: {
    owner: {
      prompt: "If you stepped away for two weeks, what would happen?",
      options: [
        "It would stall. Everything runs through me.",
        "The basics would keep going, but decisions would pile up.",
        "It would run, and I would come back to a few fires.",
        "It would run fine. Our team and our numbers handle it.",
      ],
      hook: "The business runs through you.",
      bottleneckBody:
        "That caps growth at the size of your calendar, and buyers pay more for a business that runs without its owner.",
      leak: {
        formula: "Hours on work that does not need you × what your hour is worth",
        terms: [
          { value: "15", label: "hours a week" },
          { op: "×", value: "$150", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 9675, label: "a month" },
      },
      aiEmployees: [
        { title: "Daily brief", detail: "Your numbers and priorities every morning" },
        { title: "Meeting notes", detail: "Action items sent automatically" },
        { title: "Inbox triage", detail: "Only what needs you rises to the top" },
      ],
      firstSteps: [
        "Track your week for five days and mark what only you can do.",
        "Pick five numbers to check every Monday.",
        "Write down how the business runs, sounds and sells.",
      ],
    },
    offer: {
      prompt: "How do customers react to your prices?",
      options: [
        "Most push back or ask for a discount.",
        "It depends on who is quoting.",
        "Some push back, and we hold our price.",
        "Price rarely comes up. Our offer and proof carry it.",
      ],
      hook: "When the offer is not clear, price becomes the conversation.",
      bottleneckBody: "Discounts creep in and scope grows for free, even in your busiest months.",
      leak: {
        formula: "Unbilled hours × your rate + discounts nobody asked for",
        terms: [
          { value: "11", label: "unbilled hours" },
          { op: "×", value: "$95", label: "per hour" },
          { op: "+", value: "$1,800", label: "in discounts" },
        ],
        result: { amount: 2845, label: "a month" },
      },
      aiEmployees: [
        { title: "Proposal drafts", detail: "Built from your intake notes" },
        { title: "Scope watch", detail: "Flags extra work in job notes and emails" },
        { title: "Pricing research", detail: "What the market charges for similar work" },
      ],
      firstSteps: [
        "Write your offer in one sentence: who, what result, how fast.",
        "List what is not included, and add it to every quote.",
        "Build good, better and best options for your main service.",
      ],
    },
    customer: {
      prompt: "Do you know who your most profitable customers are?",
      options: [
        "Not really. We take whoever calls.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not market to them on purpose.",
        "Yes. It is written down and our marketing aims at them.",
      ],
      hook: "Saying yes to everyone fills the schedule with the work that pays least.",
      bottleneckBody: "And your marketing ends up sounding like everyone else's.",
      leak: {
        formula: "Hours on bad-fit customers × what those hours cost",
        terms: [
          { value: "9", label: "hours a week" },
          { op: "×", value: "$60", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 2322, label: "a month" },
      },
      aiEmployees: [
        { title: "Lead tagging", detail: "Every lead and job tagged by source and type" },
        { title: "Customer voice", detail: "Exact phrases pulled from reviews and calls" },
        { title: "Prospect research", detail: "Finds prospects that look like your best customers" },
      ],
      firstSteps: [
        "Sort last year's customers by profit, not revenue.",
        "Write down what your top 10 customers have in common.",
        "Start a not-a-fit list and share it with whoever answers the phone.",
      ],
    },
    marketing: {
      prompt: "How do you know your marketing is working?",
      options: [
        "Honestly, I do not.",
        "We look at views and likes.",
        "We know roughly how many leads it brings.",
        "We track inquiries and booked work by channel.",
      ],
      hook: "Marketing without measurement is a guess.",
      bottleneckBody:
        "If you cannot see which channel books work, the budget goes to whatever feels busiest.",
      leak: {
        formula: "Marketing spend ÷ booked jobs",
        terms: [
          { value: "$3,000", label: "in ads" },
          { op: "÷", value: "4", label: "booked jobs" },
        ],
        result: { amount: 750, label: "per booked job" },
        note: "That loses money if your average job is $600.",
      },
      aiEmployees: [
        { title: "Content engine", detail: "Drafts posts from your calls, jobs and photos" },
        { title: "Repurposing", detail: "One video becomes a week of posts" },
        { title: "Reporting", detail: "Inquiries by channel, every month" },
      ],
      firstSteps: [
        "Add a clear ask to every post: call, text, book or comment.",
        "Count inquiries per channel this month, not views.",
        "Pick one or two channels and show up every week.",
      ],
    },
    leads: {
      prompt: "What happens when a lead calls or messages after hours?",
      options: [
        "It goes to voicemail, or nothing happens.",
        "We catch some of them the next day.",
        "They get an automatic reply, and we follow up later.",
        "Every lead gets an instant response and a next step, 24/7.",
      ],
      hook: "The leads already exist. They are just not getting answered fast enough.",
      bottleneckBody: "Whoever answers first usually wins the work, and right now that is not always you.",
      leak: {
        formula: "Missed leads × booking rate × close rate × average job",
        terms: [
          { value: "40", label: "missed leads" },
          { op: "×", value: "50%", label: "booked" },
          { op: "×", value: "40%", label: "closed" },
          { op: "×", value: "$800", label: "average job" },
        ],
        result: { amount: 6400, label: "a month" },
      },
      aiEmployees: [
        { title: "AI receptionist", detail: "Answers after hours and overflow" },
        { title: "Missed-call text", detail: "Instant reply when a call is missed" },
        { title: "Follow-up", detail: "Keeps going until there is an answer" },
      ],
      firstSteps: [
        "Put every lead source into one list.",
        "Set a response time standard and measure it for a week.",
        "Give every open lead a next step and a date.",
      ],
    },
    sales: {
      prompt: "What happens after you send a quote or proposal?",
      options: [
        "We wait for them to get back to us.",
        "We follow up when we remember.",
        "We follow up once or twice.",
        "Every quote gets scheduled follow-up until there is an answer.",
      ],
      hook: "Most quotes never say no. They just go quiet.",
      bottleneckBody: "Every quote without a follow-up is a deal you already earned the chance to win.",
      leak: {
        formula: "Quotes with no follow-up × win rate × average job",
        terms: [
          { value: "21", label: "quotes, no follow-up" },
          { op: "×", value: "30%", label: "win rate" },
          { op: "×", value: "$2,500", label: "average job" },
        ],
        result: { amount: 15750, label: "left on the table" },
      },
      aiEmployees: [
        { title: "Call prep", detail: "A brief before every sales call" },
        { title: "Proposal drafts", detail: "Ready within 24 hours" },
        { title: "Quote follow-up", detail: "Nudges on every open quote" },
      ],
      firstSteps: [
        "List every open quote older than 7 days and follow up today.",
        "Book the review call before you send the proposal.",
        "Write down why you won or lost every deal this month.",
      ],
    },
    delivery: {
      prompt: "How does the work get done?",
      options: [
        "Differently every time, depending on who does it.",
        "The team knows, but it is not written down.",
        "Our main services are documented.",
        "Documented, with checklists, and customers get updates automatically.",
      ],
      hook: "When the process lives in people's heads, quality depends on who shows up.",
      bottleneckBody: "The office loses hours to status calls, and you end up checking every job.",
      leak: {
        formula: "Hours of repetitive admin × hourly cost",
        terms: [
          { value: "25", label: "admin hours a week" },
          { op: "×", value: "$28", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 3010, label: "a month" },
      },
      aiEmployees: [
        { title: "Confirmations", detail: "Appointment reminders that send themselves" },
        { title: "Job updates", detail: "Customers always know what is happening" },
        { title: "Team assistant", detail: "Answers how we do things, from your playbook" },
      ],
      firstSteps: [
        "Write a checklist for your most common job.",
        "Time the office's confirmations and status calls for one week.",
        "Send every customer an update before they have to ask.",
      ],
    },
    retention: {
      prompt: "What happens after a job or project is done?",
      options: [
        "Nothing. We move on to the next one.",
        "Sometimes we ask for a review.",
        "We ask for reviews, and some customers come back.",
        "Reviews, repeat business and a recurring offer run on a system.",
      ],
      hook: "Your past customers are the warmest list you have.",
      bottleneckBody:
        "Reviews, repeat work and referrals are the lowest-cost growth there is, and most businesses never ask.",
      leak: {
        formula: "Past customers × return rate × average job",
        terms: [
          { value: "1,200", label: "past customers" },
          { op: "×", value: "3%", label: "come back" },
          { op: "×", value: "$500", label: "average job" },
        ],
        result: { amount: 18000, label: "sitting in a list nobody calls" },
      },
      aiEmployees: [
        { title: "Review requests", detail: "Sent the moment a job is done" },
        { title: "Reactivation", detail: "Brings past customers back" },
        { title: "Renewal reminders", detail: "Maintenance and renewals on time" },
      ],
      firstSteps: [
        "Ask every customer from this week for a review.",
        "Send your past customer list one useful message.",
        "Design one recurring offer, like a maintenance plan.",
      ],
    },
  },
};
