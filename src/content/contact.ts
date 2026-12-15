// TODO: adjust options, currencies and ranges to suit you.
export const needs = [
  { id: "ml", label: "A machine learning project or model" },
  { id: "web", label: "A website or web app" },
  { id: "data", label: "Data analysis or a dashboard" },
  { id: "job", label: "An internship or job opportunity" },
  { id: "collab", label: "A collaboration or hackathon team" },
  { id: "question", label: "I have a question" },
] as const;

export const budgets = [
  "Not sure yet",
  "Unpaid or learning project",
  "Under ₹25,000",
  "₹25,000 – ₹1,00,000",
  "Above ₹1,00,000",
] as const;

export const timelines = [
  "Flexible",
  "Within 2 weeks",
  "Within a month",
  "1–3 months",
  "3+ months",
] as const;