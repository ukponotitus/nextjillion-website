/* Shared by the website forms and the Worker that saves them. */
export const ENQUIRY_LIMITS = {
  name: 120,
  email: 200,
  phone: 40,
  organisation: 160,
  type: 80,
  message: 4000,
};
export const LEAD_STATUSES = ["New", "Replied", "Meeting", "Quote sent", "Won", "Lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
