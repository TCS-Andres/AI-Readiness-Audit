import type { NicheCopy } from "../types";

/** Health and wellness: clinics, med spas, studios, gyms, therapists, chiropractic. No em dashes. */
export const wellness: NicheCopy = {
  key: "wellness",
  priorityOptions: [
    { label: "Not enough new clients booking", system: "marketing" },
    { label: "Calls and messages go unanswered", system: "leads" },
    { label: "Consultations that do not book a plan", system: "sales" },
    { label: "I am stretched between clients and running the business", system: "owner" },
    { label: "Scheduling, no-shows and front desk chaos", system: "delivery" },
    { label: "Notes, billing and admin take hours away from clients", system: "delivery" },
    { label: "Clients do not rebook or come back", system: "retention" },
    { label: "Pricing, packages and discounts", system: "offer" },
  ],
  volume: {
    prompt: "How many new client inquiries or booking requests come in each month?",
    options: ["Fewer than 20", "20 to 60", "60 to 150", "More than 150"],
    midpoints: [10, 40, 105, 200],
  },
  ticket: {
    prompt: "What is a new client worth over their first year?",
    options: ["Under $300", "$300 to $1,000", "$1,000 to $3,000", "More than $3,000"],
    midpoints: [200, 650, 2000, 4500],
  },
  systems: {
    owner: {
      prompt: "If you stepped away from the practice for two weeks, what would happen?",
      options: [
        "It would stall. Everything runs through me.",
        "Appointments go on, but decisions and problems pile up.",
        "It runs, and I come back to a few fires.",
        "It runs fine. Our team and our numbers handle it.",
      ],
      hook: "The practice runs through you.",
      bottleneckBody:
        "You are caring for clients and running the business at the same time, and the business gets whatever energy is left.",
      leak: {
        formula: "Hours on admin someone else could handle × what your hour is worth",
        terms: [
          { value: "10", label: "hours a week" },
          { op: "×", value: "$200", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 8600, label: "a month" },
      },
      aiEmployees: [
        { title: "Daily brief", detail: "Today's schedule, gaps and numbers every morning" },
        { title: "Team notes", detail: "Huddles and meetings turned into tasks" },
        { title: "Inbox triage", detail: "Only what needs you reaches you" },
      ],
      firstSteps: [
        "Track your week and mark what only you can do.",
        "Check five numbers every Monday: new clients, visits, rebooking rate, no-shows, cash.",
        "Write down how a new client is welcomed, cared for and rebooked.",
      ],
    },
    offer: {
      prompt: "How do clients react to your prices and packages?",
      options: [
        "Most ask for discounts or shop around.",
        "It depends on who presents the price.",
        "Some push back, and we hold our prices.",
        "Price rarely comes up. Our packages and results carry it.",
      ],
      hook: "When you sell single visits, clients compare you visit by visit.",
      bottleneckBody:
        "Discounts become the norm, and clients never see the full plan that gets them results.",
      leak: {
        formula: "Discounted visits × average discount",
        terms: [
          { value: "120", label: "discounted visits" },
          { op: "×", value: "$25", label: "average discount" },
        ],
        result: { amount: 3000, label: "a month" },
      },
      aiEmployees: [
        { title: "Plan builder", detail: "Package options drafted from the consultation" },
        { title: "Offer tracking", detail: "Shows which packages clients choose" },
        { title: "Price research", detail: "What nearby practices charge" },
      ],
      firstSteps: [
        "Turn your most common service into a package or plan.",
        "Stop discounting single visits for one month.",
        "Write down what every package includes and what it does not.",
      ],
    },
    customer: {
      prompt: "Do you know which clients and services are most profitable?",
      options: [
        "Not really. We book whoever calls.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not market to them on purpose.",
        "Yes. It is written down and our marketing aims at them.",
      ],
      hook: "Booking everyone fills the schedule with the visits that pay least.",
      bottleneckBody:
        "Your best clients hear the same message as everyone else, so they never hear why you are different.",
      leak: {
        formula: "Hours on low-value appointments × what those hours cost",
        terms: [
          { value: "10", label: "hours a week" },
          { op: "×", value: "$80", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 3440, label: "a month" },
      },
      aiEmployees: [
        { title: "Client tagging", detail: "Every client tagged by source, service and value" },
        { title: "Client voice", detail: "Their exact words, from reviews and intake forms" },
        { title: "Look-alike targeting", detail: "Finds people like your best clients" },
      ],
      firstSteps: [
        "Sort last year's clients by lifetime value.",
        "Write down what your top 20 clients have in common.",
        "Pick the one service you want to be known for.",
      ],
    },
    marketing: {
      prompt: "How do you know your marketing brings in new clients?",
      options: [
        "Honestly, we do not.",
        "We look at followers, views and likes.",
        "We know roughly how many inquiries it brings.",
        "We track new bookings and cost per client by source.",
      ],
      hook: "Likes do not pay rent. Booked first visits do.",
      bottleneckBody:
        "Without knowing which channel books new clients, the budget goes to whatever looks busiest.",
      leak: {
        formula: "Marketing spend ÷ new clients",
        terms: [
          { value: "$2,500", label: "in marketing" },
          { op: "÷", value: "10", label: "new clients" },
        ],
        result: { amount: 250, label: "per new client" },
        note: "Worth it only if a new client is worth more than that over their first few visits.",
      },
      aiEmployees: [
        { title: "Content engine", detail: "Posts drafted from client questions and results" },
        { title: "Results stories", detail: "Client wins turned into posts, with consent" },
        { title: "Booking reports", detail: "New clients by channel, every month" },
      ],
      firstSteps: [
        "Add a booking link and a clear ask to every post.",
        "Ask every new client how they found you.",
        "Count bookings per channel this month, not followers.",
      ],
    },
    leads: {
      prompt: "What happens when someone calls or messages while you are with a client?",
      options: [
        "It goes to voicemail, or nothing happens.",
        "We get back to some of them later that day.",
        "They get an automatic reply, and we follow up later.",
        "Every call and message gets an instant reply and a booking link.",
      ],
      hook: "People who want to book already reach out. They are just not hearing back fast enough.",
      bottleneckBody:
        "They message two or three places, and the first one to answer usually gets the booking.",
      leak: {
        formula: "Missed inquiries × booking rate × visits per client × average visit",
        terms: [
          { value: "50", label: "missed inquiries" },
          { op: "×", value: "40%", label: "booked" },
          { op: "×", value: "3", label: "visits each" },
          { op: "×", value: "$120", label: "average visit" },
        ],
        result: { amount: 7200, label: "a month" },
      },
      aiEmployees: [
        { title: "AI front desk", detail: "Answers calls and DMs while you are with clients" },
        { title: "Instant booking", detail: "Sends a booking link in seconds" },
        { title: "Follow-up", detail: "Checks in until they book" },
      ],
      firstSteps: [
        "Count missed calls and unanswered messages for one week.",
        "Turn on an instant reply with your booking link.",
        "Give every open inquiry a next step and a date.",
      ],
    },
    sales: {
      prompt: "What happens after a consultation or first visit?",
      options: [
        "We hope they book again.",
        "We follow up when we remember.",
        "We follow up once or twice.",
        "Every consult ends with a plan, and follow-up runs until they decide.",
      ],
      hook: "Most consultations never get a no. They just do not book.",
      bottleneckBody:
        "Every consult without a plan and a follow-up is a client you already earned the chance to help.",
      leak: {
        formula: "Consults with no follow-up × booking rate × plan value",
        terms: [
          { value: "20", label: "consults, no follow-up" },
          { op: "×", value: "30%", label: "would book" },
          { op: "×", value: "$1,200", label: "plan value" },
        ],
        result: { amount: 7200, label: "a month" },
      },
      aiEmployees: [
        { title: "Consult prep", detail: "A brief on every new client before they arrive" },
        { title: "Plan summaries", detail: "Their plan sent right after the visit" },
        { title: "Follow-up nudges", detail: "Reminders until they book their plan" },
      ],
      firstSteps: [
        "End every consult with a written plan and a price.",
        "Follow up with every consult from the last 30 days.",
        "Write down why each consult booked or did not.",
      ],
    },
    delivery: {
      prompt: "How do appointments and client care run day to day?",
      options: [
        "Differently every day, depending on who is working.",
        "The team knows, but it is not written down.",
        "Our main services have checklists.",
        "Documented, with reminders and intake forms that run automatically.",
      ],
      hook: "When the front desk runs on memory, no-shows and double bookings follow.",
      bottleneckBody: "Your team spends hours on reminders and paperwork instead of clients.",
      leak: {
        formula: "No-shows × average visit",
        terms: [
          { value: "30", label: "no-shows" },
          { op: "×", value: "$120", label: "average visit" },
        ],
        result: { amount: 3600, label: "a month" },
      },
      aiEmployees: [
        { title: "Appointment reminders", detail: "Confirms every visit by text" },
        { title: "Digital intake", detail: "Forms filled before the client walks in" },
        { title: "Waitlist filler", detail: "Fills cancellations automatically" },
      ],
      firstSteps: [
        "Turn on text reminders the day before every visit.",
        "Move intake forms online.",
        "Track no-shows for a month and call each one.",
      ],
    },
    retention: {
      prompt: "What happens after a client's visit or program ends?",
      options: [
        "Nothing. We wait for them to come back.",
        "Sometimes we ask them to rebook or review us.",
        "We ask, and some clients come back.",
        "Rebooking, memberships and reviews run on a system.",
      ],
      hook: "Your past clients are the warmest list you have.",
      bottleneckBody:
        "A rebooking ask, a membership and a review request turn one visit into a relationship.",
      leak: {
        formula: "Lapsed clients × return rate × average visit",
        terms: [
          { value: "800", label: "lapsed clients" },
          { op: "×", value: "5%", label: "come back" },
          { op: "×", value: "$150", label: "average visit" },
        ],
        result: { amount: 6000, label: "sitting in a list nobody calls" },
      },
      aiEmployees: [
        { title: "Rebooking reminders", detail: "Sent when it is time for the next visit" },
        { title: "Review requests", detail: "Sent after every visit" },
        { title: "Win-back", detail: "Brings lapsed clients back" },
      ],
      firstSteps: [
        "Book the next visit before every client leaves.",
        "Ask every client from this week for a review.",
        "Design one membership or ongoing plan.",
      ],
    },
  },
};
