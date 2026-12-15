import type { NicheCopy } from "../types";

/** Restaurants and hospitality: restaurants, cafes, bars, catering, venues. No em dashes. */
export const hospitality: NicheCopy = {
  key: "hospitality",
  priorityOptions: [
    { label: "Not enough new guests", system: "marketing" },
    { label: "Missed calls, reservations and event inquiries", system: "leads" },
    { label: "Catering and event inquiries that never book", system: "sales" },
    { label: "I am on the floor every shift", system: "owner" },
    { label: "Inconsistent service and kitchen operations", system: "delivery" },
    { label: "Back office admin piles up: schedules, invoices and payroll", system: "delivery" },
    { label: "Guests do not come back often enough", system: "retention" },
    { label: "Menu prices, food costs and margins", system: "offer" },
  ],
  volume: {
    prompt: "How many reservation, catering and event inquiries come in each month?",
    options: ["Fewer than 50", "50 to 200", "200 to 500", "More than 500"],
    midpoints: [30, 125, 350, 700],
  },
  ticket: {
    prompt: "What is your average check per table or party?",
    options: ["Under $40", "$40 to $100", "$100 to $250", "More than $250"],
    midpoints: [30, 70, 175, 350],
  },
  systems: {
    owner: {
      prompt: "If you took two weeks off, what would happen?",
      options: [
        "It would fall apart. Every shift runs through me.",
        "Service continues, but problems and decisions pile up.",
        "It runs, and I come back to a few fires.",
        "It runs fine. Our managers and our numbers handle it.",
      ],
      hook: "Every shift still runs through you.",
      bottleneckBody:
        "That caps the business at the hours you can stand on the floor, and buyers pay more for a place that runs without its owner.",
      leak: {
        formula: "Hours on shift work a manager could handle × what your hour is worth",
        terms: [
          { value: "20", label: "hours a week" },
          { op: "×", value: "$75", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 6450, label: "a month" },
      },
      aiEmployees: [
        { title: "Daily brief", detail: "Sales, labor and reservations every morning" },
        { title: "Shift notes", detail: "Manager notes turned into tasks" },
        { title: "Inbox triage", detail: "Vendors and inquiries sorted for you" },
      ],
      firstSteps: [
        "Track your week and mark what only you can do.",
        "Check five numbers every Monday: sales, covers, labor, food cost, reviews.",
        "Write down how an opening and a closing shift should run.",
      ],
    },
    offer: {
      prompt: "How well do you know the margin on each menu item?",
      options: [
        "Not at all, and we are afraid to raise prices.",
        "Some items make money, but we are not sure which.",
        "We know our margins and adjust now and then.",
        "Every item is costed, and the menu steers guests to the winners.",
      ],
      hook: "When the menu is not engineered, your best sellers can be your worst earners.",
      bottleneckBody: "Food costs creep up while prices stay put, and discounts eat what is left.",
      leak: {
        formula: "Covers a month × margin lost per cover",
        terms: [
          { value: "2,000", label: "covers a month" },
          { op: "×", value: "$1.50", label: "margin lost each" },
        ],
        result: { amount: 3000, label: "a month" },
      },
      aiEmployees: [
        { title: "Menu analysis", detail: "Finds your most and least profitable items" },
        { title: "Cost watch", detail: "Flags supplier price jumps" },
        { title: "Price research", detail: "What nearby spots charge" },
      ],
      firstSteps: [
        "Cost out your top 10 items this week.",
        "Reprice or rework the lowest-margin best seller.",
        "Put your highest-margin items where eyes land first on the menu.",
      ],
    },
    customer: {
      prompt: "Do you know who your best guests are and what brings them in?",
      options: [
        "Not really. We serve whoever walks in.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not market to them on purpose.",
        "Yes. We know our regulars and target people like them.",
      ],
      hook: "If you market to everyone, you sound like every other place on the block.",
      bottleneckBody: "Your regulars and big-ticket guests are a profile you can find more of.",
      leak: {
        formula: "Regulars you could add × visits a month × average check",
        terms: [
          { value: "40", label: "more regulars" },
          { op: "×", value: "2", label: "visits a month" },
          { op: "×", value: "$45", label: "average check" },
        ],
        result: { amount: 3600, label: "a month" },
      },
      aiEmployees: [
        { title: "Guest tagging", detail: "Guests tagged by visits, spend and occasion" },
        { title: "Guest voice", detail: "What guests love, pulled from reviews" },
        { title: "Look-alike targeting", detail: "Finds people like your regulars nearby" },
      ],
      firstSteps: [
        "List your top 50 guests by visits and spend.",
        "Read your last 50 reviews and write down the words that repeat.",
        "Pick the one occasion you want to own, like date night or lunch.",
      ],
    },
    marketing: {
      prompt: "How do you know your marketing brings in guests?",
      options: [
        "Honestly, we do not.",
        "We look at followers, views and likes.",
        "We know roughly what fills the room.",
        "We track reservations and orders by source.",
      ],
      hook: "A full feed does not mean a full room.",
      bottleneckBody:
        "Without knowing what brings guests in, the budget goes to whatever looks busiest online.",
      leak: {
        formula: "Marketing spend ÷ new guests",
        terms: [
          { value: "$2,000", label: "in marketing" },
          { op: "÷", value: "80", label: "new guests" },
        ],
        result: { amount: 25, label: "per new guest" },
        note: "Worth it only if those guests come back.",
      },
      aiEmployees: [
        { title: "Content engine", detail: "Posts from your dishes, events and team" },
        { title: "Review replies", detail: "Every review answered in your voice" },
        { title: "Source reports", detail: "Reservations and orders by channel" },
      ],
      firstSteps: [
        "Add a reservation or order link to every post.",
        "Reply to every review this week.",
        "Track which promotion brought guests in this month.",
      ],
    },
    leads: {
      prompt: "What happens when someone calls during a rush or after closing?",
      options: [
        "It rings out or goes to voicemail.",
        "We call some of them back later.",
        "They get an automatic reply or a link.",
        "Every call and message gets answered, with a booking or order link.",
      ],
      hook: "Guests are calling. They are just not getting through during the rush.",
      bottleneckBody:
        "A missed call during service is a reservation, an order or an event booked somewhere else.",
      leak: {
        formula: "Missed calls × booking rate × average party spend",
        terms: [
          { value: "120", label: "missed calls" },
          { op: "×", value: "25%", label: "would book" },
          { op: "×", value: "$90", label: "average party" },
        ],
        result: { amount: 2700, label: "a month" },
      },
      aiEmployees: [
        { title: "AI host", detail: "Answers calls during the rush and after close" },
        { title: "Reservations by text", detail: "Books tables and takes orders" },
        { title: "Event inquiry capture", detail: "Collects date, size and budget" },
      ],
      firstSteps: [
        "Count missed calls during service for one week.",
        "Turn on an answering assistant for rush hours.",
        "Reply to every event inquiry within the hour.",
      ],
    },
    sales: {
      prompt: "What happens with private event and catering inquiries?",
      options: [
        "We reply when we get to it, if at all.",
        "We send a menu and wait.",
        "We follow up once or twice.",
        "Every inquiry gets a fast proposal and follow-up until it books.",
      ],
      hook: "Most event inquiries never get a no. They just book somewhere else.",
      bottleneckBody:
        "Catering and private events are your biggest checks, and they reward whoever follows up first.",
      leak: {
        formula: "Event inquiries with no follow-up × booking rate × average event",
        terms: [
          { value: "10", label: "inquiries, no follow-up" },
          { op: "×", value: "30%", label: "would book" },
          { op: "×", value: "$2,500", label: "average event" },
        ],
        result: { amount: 7500, label: "left on the table" },
      },
      aiEmployees: [
        { title: "Event proposals", detail: "Menus and pricing drafted the same day" },
        { title: "Inquiry follow-up", detail: "Nudges until the event is booked" },
        { title: "Deposit reminders", detail: "Collects deposits on time" },
      ],
      firstSteps: [
        "Reply to every event inquiry within 24 hours.",
        "Create three ready-to-send event packages.",
        "Follow up with every open inquiry from the last 30 days.",
      ],
    },
    delivery: {
      prompt: "How consistent are service and kitchen operations?",
      options: [
        "It changes every shift, depending on who is working.",
        "The team knows, but it is not written down.",
        "Our main stations have checklists.",
        "Documented, with checklists, prep lists and training for every role.",
      ],
      hook: "When standards live in people's heads, every shift is a different restaurant.",
      bottleneckBody:
        "Turnover resets your training, schedules and invoices eat your nights, and waste and comps cut into the margin.",
      leak: {
        formula: "Monthly waste and comps + back office hours × hourly cost",
        terms: [
          { value: "$2,580", label: "waste and comps a month" },
          { op: "+", value: "43", label: "back office hours a month" },
          { op: "×", value: "$25", label: "per hour" },
        ],
        result: { amount: 3655, label: "a month" },
      },
      aiEmployees: [
        { title: "Training assistant", detail: "New hires ask how things are done and get your answer" },
        { title: "Shift and prep lists", detail: "Built from your forecast, logged as they get done" },
        { title: "Back office assistant", detail: "Vendor invoices logged and staff schedules drafted" },
      ],
      firstSteps: [
        "Write an opening and closing checklist for every station.",
        "Track waste and comps for two weeks.",
        "Time your back office work for one week: schedules, invoices, payroll.",
      ],
    },
    retention: {
      prompt: "What happens after a guest's visit?",
      options: [
        "Nothing. We hope they come back.",
        "Sometimes we ask for a review.",
        "We ask for reviews, and some guests join our list.",
        "Reviews, a guest list and loyalty offers run on a system.",
      ],
      hook: "Your past guests are the cheapest covers you will ever fill.",
      bottleneckBody: "A guest list, a review ask and a reason to return turn one visit into a habit.",
      leak: {
        formula: "Guests on file × return rate × average check",
        terms: [
          { value: "3,000", label: "guests on file" },
          { op: "×", value: "5%", label: "come back" },
          { op: "×", value: "$60", label: "average check" },
        ],
        result: { amount: 9000, label: "a month" },
      },
      aiEmployees: [
        { title: "Guest list builder", detail: "Captures guests at reservation and checkout" },
        { title: "Win-back offers", detail: "Invites guests who have not been in" },
        { title: "Review requests", detail: "Sent after every visit" },
      ],
      firstSteps: [
        "Start collecting guest emails or phone numbers this week.",
        "Send your list one reason to come back this month.",
        "Ask every table for a review on the receipt or by text.",
      ],
    },
  },
};
