export type IntegrationCategory = "Video & Calendar" | "Messaging & Email" | "ATS & Identity";

export interface IntegrationItem {
  id: string;
  name: string;
  category: IntegrationCategory;
  description: string;
  status: "available" | "coming_soon";
  badgeColor: string;
  shortCode: string;
  what: string;
  recruitment: string;
  dataExchanged: string[];
  setup: string;
  availability: string;
}

/**
 * Integration list carried over from the existing approved site copy.
 * Official partner logo files are not in the repository yet — monogram badges are used until
 * logo assets and usage permissions are supplied.
 */
export const integrationsList: IntegrationItem[] = [
  {
    id: "google-meet",
    name: "Google Meet",
    category: "Video & Calendar",
    description: "Generate meeting links for live interviews.",
    status: "available",
    badgeColor: "#2E7E40",
    shortCode: "GM",
    what: "Creates a Google Meet link when you schedule a live interview round.",
    recruitment: "Move shortlisted candidates from recorded answers to a live conversation without copying links by hand.",
    dataExchanged: ["Interview date and time", "Interviewer and candidate email addresses", "Generated meeting link"],
    setup: "A workspace admin connects a Google Workspace account in HireAI settings.",
    availability: "Available",
  },
  {
    id: "google-calendar",
    name: "Google Calendar",
    category: "Video & Calendar",
    description: "Synchronise scheduled interviews.",
    status: "available",
    badgeColor: "#508CCC",
    shortCode: "GC",
    what: "Adds scheduled interviews to interviewer and candidate calendars.",
    recruitment: "Keeps live rounds visible in the calendars your team already uses.",
    dataExchanged: ["Event title, time and duration", "Attendee email addresses", "Meeting link"],
    setup: "Connect Google Calendar through the Google account used by your workspace.",
    availability: "Available",
  },
  {
    id: "gmail-smtp",
    name: "Gmail SMTP",
    category: "Messaging & Email",
    description: "Send recruitment emails from your own address.",
    status: "available",
    badgeColor: "#E85338",
    shortCode: "SM",
    what: "Sends interview invitations and updates through your organisation's Gmail account.",
    recruitment: "Candidates receive invitations from an address they recognise, which helps them trust the link.",
    dataExchanged: ["Candidate name and email address", "Invitation and reminder content", "Interview link"],
    setup: "Add SMTP credentials for a Gmail or Google Workspace sender in workspace settings.",
    availability: "Available",
  },
  {
    id: "amazon-ses",
    name: "Amazon SES",
    category: "Messaging & Email",
    description: "Send automated email notifications.",
    status: "available",
    badgeColor: "#F49426",
    shortCode: "SE",
    what: "Delivers automated email notifications through Amazon Simple Email Service.",
    recruitment: "Suited to higher-volume invitations, such as campus drives and bulk hiring.",
    dataExchanged: ["Candidate email address", "Notification content", "Delivery status"],
    setup: "Configure a verified SES sender identity for your organisation.",
    availability: "Available",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    category: "Messaging & Email",
    description: "Send interview and assessment invitations.",
    status: "available",
    badgeColor: "#4CAF5A",
    shortCode: "WA",
    what: "Sends interview and assessment invitations by WhatsApp message.",
    recruitment: "Reaches candidates who check messages more often than email.",
    dataExchanged: ["Candidate phone number", "Invitation message and link"],
    setup: "Our team helps connect an approved WhatsApp Business sender.",
    availability: "Available",
  },
  {
    id: "zoho-recruit",
    name: "Zoho Recruit",
    category: "ATS & Identity",
    description: "Synchronise candidate and job information.",
    status: "available",
    badgeColor: "#272B69",
    shortCode: "ZR",
    what: "Synchronises candidate and job information between Zoho Recruit and HireAI.",
    recruitment: "Run interviews in HireAI while keeping Zoho Recruit as your system of record.",
    dataExchanged: ["Job openings", "Candidate profiles", "Interview status and outcomes"],
    setup: "Authorise your Zoho Recruit account from HireAI integration settings.",
    availability: "Available",
  },
  {
    id: "google-sign-in",
    name: "Google Sign-In",
    category: "ATS & Identity",
    description: "Secure access using Google accounts.",
    status: "available",
    badgeColor: "#6D73C2",
    shortCode: "GS",
    what: "Lets your team sign in to HireAI with their Google accounts.",
    recruitment: "Fewer passwords for recruiters and hiring managers.",
    dataExchanged: ["Name and email address from the Google account"],
    setup: "Choose Sign in with Google on the HireAI sign-in screen.",
    availability: "Available",
  },
];

export const comingSoonIntegrations: IntegrationItem[] = [
  {
    id: "slack",
    name: "Slack",
    category: "Messaging & Email",
    description: "Notifications for new submissions and completed evaluations.",
    status: "coming_soon",
    badgeColor: "#1A1C1E",
    shortCode: "SL",
    what: "Will post channel notifications when candidates submit interviews or evaluations are ready.",
    recruitment: "Keeps hiring teams informed without checking the dashboard.",
    dataExchanged: ["Candidate name", "Role", "Submission or evaluation status"],
    setup: "Details will be published when the integration is released.",
    availability: "Coming soon",
  },
];
