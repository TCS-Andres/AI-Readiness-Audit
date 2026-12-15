import type { NicheCopy } from "../types";

/** Retail and e-commerce: online stores, boutiques, product brands. No em dashes. */
export const retail: NicheCopy = {
  key: "retail",
  priorityOptions: [
    { label: "Not enough traffic or new customers", system: "marketing" },
    { label: "Questions and messages go unanswered", system: "leads" },
    { label: "Carts and quotes that never turn into orders", system: "sales" },
    { label: "I am doing everything myself", system: "owner" },
    { label: "Fulfillment, inventory and returns are messy", system: "delivery" },
    { label: "Emails, bookkeeping and admin take over my day", system: "delivery" },
    { label: "Customers buy once and never come back", system: "retention" },
    { label: "Discounts and thin margins", system: "offer" },
  ],
  volume: {
    prompt: "How many orders do you get in a typical month?",
    options: ["Fewer than 200", "200 to 1,000", "1,000 to 5,000", "More than 5,000"],
    midpoints: [100, 600, 3000, 7500],
  },
  ticket: {
    prompt: "What is your average order value?",
    options: ["Under $40", "$40 to $100", "$100 to $300", "More than $300"],
    midpoints: [30, 70, 200, 450],
  },
  systems: {
    owner: {
      prompt: "If you stepped away from the business for two weeks, what would happen?",
      options: [
        "It would stall. Everything runs through me.",
        "Orders keep going, but decisions and problems pile up.",
        "It runs, and I come back to a few fires.",
        "It runs fine. Our team and dashboards handle it.",
      ],
      hook: "The store runs through you.",
      bottleneckBody:
        "Product, customers, ads and shipping all wait on you, so growth stops where your day ends.",
      leak: {
        formula: "Hours on work someone else could handle × what your hour is worth",
        terms: [
          { value: "15", label: "hours a week" },
          { op: "×", value: "$100", label: "per hour" },
          { op: "×", value: "4.3", label: "weeks" },
        ],
        result: { amount: 6450, label: "a month" },
      },
      aiEmployees: [
        { title: "Daily brief", detail: "Sales, ad spend and stock every morning" },
        { title: "Meeting notes", detail: "Calls turned into tasks" },
        { title: "Inbox triage", detail: "Suppliers and customers sorted for you" },
      ],
      firstSteps: [
        "Track your week and mark what only you can do.",
        "Check five numbers every Monday: sales, orders, average order, ad cost, repeat rate.",
        "Write down how an order flows from click to doorstep.",
      ],
    },
    offer: {
      prompt: "How much do you rely on discounts to sell?",
      options: [
        "Most sales need a discount or a coupon.",
        "We run a sale whenever things slow down.",
        "We discount sometimes, on our own terms.",
        "Rarely. Bundles and value carry our price.",
      ],
      hook: "When sales depend on discounts, customers learn to wait for the next one.",
      bottleneckBody:
        "Margins shrink, and full-price buyers start feeling like the only ones who overpaid.",
      leak: {
        formula: "Discounted orders × average discount",
        terms: [
          { value: "300", label: "discounted orders" },
          { op: "×", value: "$12", label: "average discount" },
        ],
        result: { amount: 3600, label: "a month" },
      },
      aiEmployees: [
        { title: "Bundle builder", detail: "Finds products that sell well together" },
        { title: "Margin watch", detail: "Flags orders that lose money" },
        { title: "Price research", detail: "What competitors charge" },
      ],
      firstSteps: [
        "Build one bundle around your best seller.",
        "Cut one recurring discount and watch what happens.",
        "Know your margin on your top 10 products.",
      ],
    },
    customer: {
      prompt: "Do you know who your best customers are and what they buy?",
      options: [
        "Not really. We sell to whoever shows up.",
        "I have a feeling, but nothing written down.",
        "Roughly, but we do not market to them on purpose.",
        "Yes. We know our best segments and target them.",
      ],
      hook: "Marketing to everyone means paying to reach people who will never buy.",
      bottleneckBody: "Your best customers share a profile you can find more of.",
      leak: {
        formula: "Ad spend × share reaching the wrong audience",
        terms: [
          { value: "$5,000", label: "in ad spend" },
          { op: "×", value: "30%", label: "wrong audience" },
        ],
        result: { amount: 1500, label: "a month" },
      },
      aiEmployees: [
        { title: "Customer segments", detail: "Groups customers by spend and behavior" },
        { title: "Review mining", detail: "What buyers love, pulled from reviews" },
        { title: "Look-alike audiences", detail: "Finds shoppers like your best buyers" },
      ],
      firstSteps: [
        "List your top 100 customers by lifetime spend.",
        "Write down what they have in common.",
        "Point your next campaign only at people like them.",
      ],
    },
    marketing: {
      prompt: "How do you know which marketing brings in sales?",
      options: [
        "Honestly, we do not.",
        "We look at clicks, followers and likes.",
        "We know roughly which channels sell.",
        "We track orders and cost per customer by channel.",
      ],
      hook: "Clicks and likes are not sales.",
      bottleneckBody:
        "Without cost per customer by channel, the budget goes to whatever platform reports the prettiest numbers.",
      leak: {
        formula: "Ad spend ÷ new customers",
        terms: [
          { value: "$5,000", label: "in ads" },
          { op: "÷", value: "100", label: "new customers" },
        ],
        result: { amount: 50, label: "per new customer" },
        note: "That loses money if the profit on a first order is under $50.",
      },
      aiEmployees: [
        { title: "Content engine", detail: "Product posts and videos drafted for you" },
        { title: "Ad variations", detail: "New creative to test every week" },
        { title: "Channel reports", detail: "Orders and cost per customer by channel" },
      ],
      firstSteps: [
        "Track cost per new customer by channel this month.",
        "Add one clear call to action to every post.",
        "Pause the channel with the worst cost per customer.",
      ],
    },
    leads: {
      prompt: "What happens when a shopper messages or calls with a question?",
      options: [
        "It sits for days, or nobody answers.",
        "We reply when we get to it.",
        "They get an automatic reply, and we follow up later.",
        "Every question gets an instant answer, day or night.",
      ],
      hook: "Shoppers with questions are ready to buy. They are just waiting on an answer.",
      bottleneckBody: "Every unanswered question is a sale that goes to a store that answered first.",
      leak: {
        formula: "Unanswered questions × conversion rate × average order",
        terms: [
          { value: "200", label: "unanswered questions" },
          { op: "×", value: "20%", label: "would buy" },
          { op: "×", value: "$70", label: "average order" },
        ],
        result: { amount: 2800, label: "a month" },
      },
      aiEmployees: [
        { title: "AI shopping assistant", detail: "Answers product questions 24/7" },
        { title: "Order status answers", detail: "Handles where-is-my-order instantly" },
        { title: "Back-in-stock alerts", detail: "Tells shoppers when it is back" },
      ],
      firstSteps: [
        "Count unanswered messages and calls for one week.",
        "Turn on instant answers for your top 10 questions.",
        "Add chat to your best-selling product pages.",
      ],
    },
    sales: {
      prompt: "What happens when someone abandons a cart or asks for a quote?",
      options: [
        "Nothing. We let them go.",
        "We follow up when we remember.",
        "We send one reminder.",
        "Every cart and quote gets a follow-up sequence until they decide.",
      ],
      hook: "Most abandoned carts are not a no. They are a not right now.",
      bottleneckBody: "A timely reminder brings back sales you already paid to attract.",
      leak: {
        formula: "Abandoned carts × recovery rate × average order",
        terms: [
          { value: "400", label: "abandoned carts" },
          { op: "×", value: "10%", label: "recovered" },
          { op: "×", value: "$80", label: "average order" },
        ],
        result: { amount: 3200, label: "a month" },
      },
      aiEmployees: [
        { title: "Cart recovery", detail: "Reminders by email and text" },
        { title: "Quote follow-up", detail: "Nudges on wholesale and bulk quotes" },
        { title: "Checkout helper", detail: "Answers the question that stopped the checkout" },
      ],
      firstSteps: [
        "Turn on a three-step abandoned cart sequence.",
        "Follow up on every open wholesale or bulk quote.",
        "Ask five recent abandoners what stopped them.",
      ],
    },
    delivery: {
      prompt: "How do fulfillment, inventory and returns run?",
      options: [
        "Differently every time, and mistakes happen often.",
        "The team knows, but it is not written down.",
        "Our main steps are documented.",
        "Documented, with stock alerts, and customers are updated automatically.",
      ],
      hook: "When fulfillment runs on memory, mistakes ship with the orders.",
      bottleneckBody:
        "Wrong items and stockouts turn into returns and bad reviews, and emails and bookkeeping eat the rest of your day.",
      leak: {
        formula: "Order mistakes and returns × cost each + admin hours × hourly cost",
        terms: [
          { value: "40", label: "mistakes and returns" },
          { op: "×", value: "$35", label: "cost each" },
          { op: "+", value: "43", label: "hours on emails and books a month" },
          { op: "×", value: "$25", label: "per hour" },
        ],
        result: { amount: 2475, label: "a month" },
      },
      aiEmployees: [
        { title: "Inbox assistant", detail: "Answers order and return questions by your rules" },
        { title: "Stock alerts", detail: "Warns you before a best seller runs out" },
        { title: "Bookkeeping helper", detail: "Sales, fees and receipts sorted for your books" },
      ],
      firstSteps: [
        "Write a packing checklist for your top products.",
        "Set low-stock alerts on your best sellers.",
        "Write saved replies for your ten most common customer emails.",
      ],
    },
    retention: {
      prompt: "What happens after someone buys from you?",
      options: [
        "Nothing. We hope they come back.",
        "Sometimes we send a thank you or ask for a review.",
        "We have some emails, and some customers buy again.",
        "Reviews, reorder reminders and loyalty run on a system.",
      ],
      hook: "Your past buyers are the cheapest sales you will ever make.",
      bottleneckBody: "A review ask, a reorder reminder and a reason to return turn one order into many.",
      leak: {
        formula: "Past buyers × repeat rate × average order",
        terms: [
          { value: "5,000", label: "past buyers" },
          { op: "×", value: "3%", label: "buy again" },
          { op: "×", value: "$60", label: "average order" },
        ],
        result: { amount: 9000, label: "sitting in a list nobody emails" },
      },
      aiEmployees: [
        { title: "Post-purchase flow", detail: "Thank you, tips and a review request" },
        { title: "Reorder reminders", detail: "Sent when it is time to restock" },
        { title: "Win-back", detail: "Brings lapsed buyers back" },
      ],
      firstSteps: [
        "Ask every buyer from this week for a review.",
        "Send past buyers one reason to come back this month.",
        "Set up a reorder reminder for your most repeatable product.",
      ],
    },
  },
};
