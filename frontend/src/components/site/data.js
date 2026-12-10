import { Receipt, FileText, Building2, Rocket, BookOpen, LineChart, ShieldCheck } from "lucide-react";

export const FIRM = {
  phone: "+91 95363 01255",
  tel: "+919536301255",
  wa: "https://wa.me/919536301255",
  email: "mail@bizvision.in",
  insta: "https://www.instagram.com/bizvisionconsultx",
  address: "I Floor, 207/3 North Vijay Nagar Colony, Agra – 282004, Uttar Pradesh, India",
  hours: "Monday to Saturday, 9:00 AM to 9:00 PM IST",
};

export const SERVICES = [
  { key: "gst", name: "GST", icon: Receipt, span: "",
    text: "Monthly returns filed on time, input tax credit matched to your books, and one person who knows every GSTIN you hold.",
    items: ["Registration", "GSTR-1 and GSTR-3B", "GSTR-9 annual return", "ITC reconciliation", "Multi-state GST", "Compliance support"] },
  { key: "income-tax", name: "Income Tax", icon: FileText, span: "",
    text: "Returns for salaried and business income, planned in advance rather than in the last week of July.",
    items: ["ITR filing", "Tax planning", "Tax-regime review", "Advisory"] },
  { key: "company", name: "Company Registration", icon: Building2, span: "",
    text: "Pick the right structure first. Then register it and keep ROC filings current.",
    items: ["Private Limited", "LLP and OPC", "Entity selection", "ROC and annual compliance"] },
  { key: "startup", name: "Startup Compliance", icon: Rocket, span: "",
    text: "A compliance calendar from day one, and books an investor can read without questions.",
    items: ["Compliance package", "DPIIT / Startup India", "Investor-ready books", "Founder guidance"] },
  { key: "books", name: "Accounting and Bookkeeping", icon: BookOpen, span: "md:col-span-2",
    text: "Clean monthly books, reconciled to the bank, with MIS reports you can act on. Payroll and HR compliance included where you need it.",
    items: ["Bookkeeping", "Bank reconciliation", "Payables and receivables", "Financial statements", "MIS reporting", "Payroll and HR compliance"],
    intl: true },
  { key: "vcfo", name: "Virtual CFO", icon: LineChart, span: "",
    text: "Senior financial judgement without a full-time hire. Structuring, funding and growth decisions, worked through with you.",
    items: ["Financial controller", "Business structuring", "Funding and capital", "Succession planning"] },
  { key: "audit", name: "Audit and Notices", icon: ShieldCheck, span: "",
    text: "Audit support across statutory, internal, tax, compliance, due-diligence and forensic work. If a notice arrives, we analyse it, respond and represent you.",
    items: ["Statutory and internal audit", "Due-diligence and forensic support", "Notice response and representation", "TDS / TCS returns"] },
];

export const SERVICE_OPTIONS = [
  "Income Tax", "GST", "Company Registration", "Startup Compliance",
  "Accounting and Bookkeeping", "Virtual CFO", "Audit and Notices", "Not sure",
];

export const ROLES = ["Founder or startup", "Business owner", "Professional or freelancer", "International bookkeeping client"];
export const TIMELINES = ["Urgent (this week)", "This month", "Planning ahead"];

export const AUDIENCES = [
  { key: "founders", tab: "Founders", title: "Early-stage founders and first-time entrepreneurs",
    text: "You want to build the product, not learn the Companies Act. We set up the company, register you with DPIIT, and keep your books ready for the first investor conversation.",
    needs: ["Company registration", "DPIIT / Startup India", "Compliance setup", "Investor-ready books", "Virtual CFO"] },
  { key: "owners", tab: "Business owners", title: "Business owners and self-employed professionals",
    text: "Your GST, income tax and books in one place, handled by one CA who knows how your business actually runs.",
    needs: ["GST returns", "Income tax", "ITC management", "Bookkeeping", "Audit preparation"] },
  { key: "established", tab: "Established businesses", title: "Established, multi-entity businesses",
    text: "More states, more entities, more at stake. Planning and controls that hold up as you grow.",
    needs: ["Corporate tax planning", "Multi-state GST", "Multi-entity support", "CFO advisory"] },
  { key: "individuals", tab: "Individuals", title: "Salaried professionals, freelancers and consultants",
    text: "Your return filed correctly, the right tax regime chosen, and someone to ask when a question comes up mid-year.",
    needs: ["ITR filing", "Deductions", "Tax-regime review", "Year-round tax advice"] },
  { key: "intl", tab: "International", title: "International bookkeeping clients",
    text: "Remote bookkeeping for businesses in the US, Canada, UK and UAE, kept in the software you already use.",
    needs: ["QuickBooks", "Xero", "Zoho Books", "Monthly close", "Reconciliations"] },
];

export const FAQS = [
  { q: "Who will actually handle my file?", a: "A qualified chartered accountant, named in your written proposal. You get their phone number, WhatsApp and email, and you can speak to them directly." },
  { q: "What happens in the free 30-minute consultation?", a: "You speak with CA Kushagra Agarwal about what you need. If we are a good fit, you receive a written proposal with scope, timeline and fee. There is no obligation to proceed." },
  { q: "Do you work with businesses outside Agra?", a: "Yes. We work with founders and businesses in Delhi/NCR, Bengaluru, Indore and across India, and provide remote bookkeeping for clients in the US, Canada, UK and UAE. Work happens over video calls, WhatsApp and email." },
  { q: "How are fees decided?", a: "Fees are set by the scope of work and written into your proposal before you commit. We compete on quality, expertise and value, not on being the cheapest." },
  { q: "What is the Complete Compliance Shield?", a: "If a tax notice relates to a return BizVision consultX filed, we handle the response at no extra cost. Terms and exclusions are set out in your proposal." },
  { q: "How quickly will you reply?", a: "Phone and WhatsApp within 30 minutes during business hours. Email and form inquiries within 4 business hours. Messages outside business hours are answered the next business morning." },
];
