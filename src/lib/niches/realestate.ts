import type { NicheCopy } from "../types";

/** Real estate: agents, teams and brokerages. Revenue is asked as GCI. No em dashes. */
export const realestate: NicheCopy = {
  key: "realestate",
  priorityOptions: [
    { label: "Not enough new leads", system: "marketing" },
    { label: "Leads go cold before we reach them", system: "leads" },
    { label: "Appointments that do not turn into signed clients", system: "sales" },
    { label: "I am the rainmaker and the operator", system: "owner" },
    { label: "Transactions feel chaotic", system: "delivery" },
    { label: "Paperwork, CRM updates and admin eat into my selling time", system: "delivery" },
    { label: "Past clients do not refer or come back", system: "retention" },
    { label: "Commission pressure and discounting", system: "offer" },
  ],
  volume: {
    prompt: "How many new leads come in during a typical month?",
    options: ["Fewer than 20", "20 to 75", "75 to 200", "More than 200"],
    midpoints: [10, 45, 135, 275],
  },
  ticket: {
    prompt: "What is your average commission per closing?",
    options: ["Under $5,000", "$5,000 to $10,000", "$10,000 to $20,000", "More than $20,000"],
    midpoints: [3500, 7500, 15000, 25000],
  },
  revenuePrompt: "What is your approximate annual GCI (gross commission income)?",
  systems: {
    owner: {
      prompt: "If you stepped away from your business for two weeks, what would happen?",
      options: [
        "Deals would stall. Everything runs through me.",
        "Transactions keep moving, but leads and decisions pile up.",
        "It runs, and I come back to a few fires.",
        "It runs fine. Our team, systems and numbers handle it.",
      ],
      hook: "Every lead, showing and deal still runs through you.",
      bottleneckBody:
        "That caps your business at your calendar, and a team that cannot close without you cannot scale.",
      leak: {
        formula: "Hours on admin someone else could handle × what your hour is worth",
        terms: [
          { value: "15", label: "hours a week" },
          { op: "×", value: "$150", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 9675, label: "a month" },
      },
      aiEmployees: [
        { title: "Daily brief", detail: "Showings, deadlines and pipeline every morning" },
        { title: "Call notes", detail: "Client calls turned into tasks" },
        { title: "Inbox triage", detail: "Only what needs you reaches you" },
      ],
      firstSteps: [
        "Track your week and mark what only you can do.",
        "Check five numbers every Monday: new leads, appointments, signed clients, pending deals, GCI.",
        "Write down how a client moves from first call to closing.",
      ],
    },
    offer: {
      prompt: "How often do clients push back on your commission?",
      options: [
        "Almost every time, and I usually give some up.",
        "Often. It depends on the client.",
        "Sometimes, and I hold my rate.",
        "Rarely. My value and track record carry it.",
      ],
      hook: "When your value is not clear, commission becomes the conversation.",
      bottleneckBody: "Every point you give up comes straight out of your pocket.",
      leak: {
        formula: "Commission given up × average price × closings",
        terms: [
          { value: "0.5%", label: "commission given up" },
          { op: "×", value: "$400,000", label: "average price" },
          { op: "×", value: "3", label: "closings a month" },
        ],
        result: { amount: 6000, label: "a month" },
      },
      aiEmployees: [
        { title: "Listing presentations", detail: "Your value and results, built for each seller" },
        { title: "Market reports", detail: "Local data that backs your pricing advice" },
        { title: "Net sheets", detail: "Sellers see what they keep, fast" },
      ],
      firstSteps: [
        "Write down exactly what a client gets from you that others skip.",
        "Build a one-page track record with your numbers.",
        "Practice holding your rate before your next listing appointment.",
      ],
    },
    customer: {
      prompt: "Do you know which clients and lead sources bring your best deals?",
      options: [
        "Not really. We work every lead the same.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not focus on them on purpose.",
        "Yes. We know our best client types and sources and focus there.",
      ],
      hook: "Working every lead the same spreads your time across deals that never close.",
      bottleneckBody: "Your best deals come from a type of client and a source you can find more of.",
      leak: {
        formula: "Hours on low-odds leads × what those hours cost",
        terms: [
          { value: "10", label: "hours a week" },
          { op: "×", value: "$100", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 4300, label: "a month" },
      },
      aiEmployees: [
        { title: "Lead scoring", detail: "Ranks leads by how likely they are to move" },
        { title: "Client voice", detail: "What clients say, pulled from calls and reviews" },
        { title: "Farm targeting", detail: "Finds neighborhoods that match your best deals" },
      ],
      firstSteps: [
        "List your last 20 closings by source and client type.",
        "Write down what your best five clients had in common.",
        "Pick one neighborhood or niche to own.",
      ],
    },
    marketing: {
      prompt: "How do you know which marketing brings in clients?",
      options: [
        "Honestly, I do not.",
        "I look at views, likes and clicks.",
        "I know roughly how many leads it brings.",
        "I track appointments and closings by source.",
      ],
      hook: "Leads are not closings.",
      bottleneckBody:
        "Without cost per closing by source, the budget goes to whichever portal sends the most names.",
      leak: {
        formula: "Marketing spend ÷ closings",
        terms: [
          { value: "$4,000", label: "in marketing" },
          { op: "÷", value: "2", label: "closings" },
        ],
        result: { amount: 2000, label: "per closing" },
        note: "Worth it on a $12,000 commission, as long as you know which source closed.",
      },
      aiEmployees: [
        { title: "Listing content", detail: "Posts and videos drafted for every listing" },
        { title: "Market updates", detail: "Neighborhood news in your voice" },
        { title: "Source reports", detail: "Appointments and closings by source" },
      ],
      firstSteps: [
        "Track every closing back to its source.",
        "Post one neighborhood update every week.",
        "Cut the source with the worst cost per closing.",
      ],
    },
    leads: {
      prompt: "When a new lead comes in, how fast does someone reach them?",
      options: [
        "Hours or days later, if at all.",
        "Usually the same day.",
        "Within the hour, with an automatic text first.",
        "Within minutes, every time, day or night.",
      ],
      hook: "The leads already exist. They are just going cold before you reach them.",
      bottleneckBody:
        "Online leads often reach out to several agents, and the first one to respond usually gets the appointment.",
      leak: {
        formula: "Leads that go cold × appointment rate × close rate × average commission",
        terms: [
          { value: "30", label: "cold leads" },
          { op: "×", value: "20%", label: "appointments" },
          { op: "×", value: "25%", label: "closed" },
          { op: "×", value: "$10,000", label: "average commission" },
        ],
        result: { amount: 15000, label: "a month" },
      },
      aiEmployees: [
        { title: "Speed-to-lead texting", detail: "Every lead texted within a minute" },
        { title: "AI inside sales", detail: "Qualifies and books appointments 24/7" },
        { title: "Long-term nurture", detail: "Stays in touch until they are ready" },
      ],
      firstSteps: [
        "Measure how fast you respond to new leads for one week.",
        "Set a five-minute response standard.",
        "Put every lead source into one list.",
      ],
    },
    sales: {
      prompt: "What happens after a buyer or listing appointment?",
      options: [
        "We wait for them to decide.",
        "We follow up when we remember.",
        "We follow up once or twice.",
        "Every appointment gets scheduled follow-up until they sign.",
      ],
      hook: "Most appointments never get a no. They just go quiet.",
      bottleneckBody: "Every appointment without a follow-up is a client you already earned the chance to win.",
      leak: {
        formula: "Appointments with no follow-up × sign rate × average commission",
        terms: [
          { value: "8", label: "appointments, no follow-up" },
          { op: "×", value: "30%", label: "would sign" },
          { op: "×", value: "$10,000", label: "average commission" },
        ],
        result: { amount: 24000, label: "left on the table" },
      },
      aiEmployees: [
        { title: "Appointment prep", detail: "A brief on every client before you meet" },
        { title: "Same-day recap", detail: "A summary and next steps after every meeting" },
        { title: "Follow-up nudges", detail: "Reminders until they sign" },
      ],
      firstSteps: [
        "Follow up today with every appointment from the last 30 days.",
        "Send a recap within an hour of every appointment.",
        "Write down why each client signed or did not.",
      ],
    },
    delivery: {
      prompt: "How do transactions run from contract to closing?",
      options: [
        "Differently every time, and things slip.",
        "We know the steps, but they are not written down.",
        "We have a checklist for most deals.",
        "A documented checklist, and clients get updates automatically.",
      ],
      hook: "When every deal runs from memory, deadlines slip and clients get anxious.",
      bottleneckBody: "You spend evenings answering what-is-next instead of finding the next client.",
      leak: {
        formula: "Hours on status calls and paperwork × hourly cost",
        terms: [
          { value: "15", label: "hours a week" },
          { op: "×", value: "$40", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 2580, label: "a month" },
      },
      aiEmployees: [
        { title: "Deadline tracker", detail: "Every contract date tracked and flagged" },
        { title: "Client updates", detail: "Buyers and sellers know what is next" },
        { title: "Document prep", detail: "Forms and emails drafted from the contract" },
      ],
      firstSteps: [
        "Write a contract-to-close checklist.",
        "Send clients a weekly update before they ask.",
        "List every deadline on your next deal in one place.",
      ],
    },
    retention: {
      prompt: "What happens after a deal closes?",
      options: [
        "Nothing. We move on to the next one.",
        "Sometimes we ask for a review or referral.",
        "We stay in touch with some past clients.",
        "Reviews, check-ins and referral asks run on a system.",
      ],
      hook: "Your past clients and sphere are your best source of the next deal.",
      bottleneckBody:
        "Clients forget their agent fast unless you stay in touch, and a referral is the warmest lead there is.",
      leak: {
        formula: "Past clients × referral or repeat rate × average commission",
        terms: [
          { value: "300", label: "past clients" },
          { op: "×", value: "5%", label: "refer or return" },
          { op: "×", value: "$9,000", label: "average commission" },
        ],
        result: { amount: 135000, label: "a year" },
      },
      aiEmployees: [
        { title: "Home anniversary touches", detail: "Check-ins on every closing anniversary" },
        { title: "Review requests", detail: "Sent right after closing" },
        { title: "Home value updates", detail: "Past clients see what their home is worth" },
      ],
      firstSteps: [
        "Ask every client who closed this year for a review.",
        "Call or text 10 past clients this week.",
        "Set a check-in on every client's closing anniversary.",
      ],
    },
  },
};
