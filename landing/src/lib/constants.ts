export const SITE_URL = "https://www.doqto.ai";

export const STORE_LINKS = {
  appStore: "https://apps.apple.com/app/id6823733882",
  googlePlay: "https://play.google.com/store/apps/details?id=com.doqto.app",
} as const;

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/doqto-ai/",
  instagram: "https://www.instagram.com/doqto.ai/",
  facebook: "https://www.facebook.com/profile.php?id=61596756242591",
} as const;

export const SECTION_IDS = {
  top: "top",
  security: "security",
  routed: "routed",
  delivered: "delivered",
  heard: "heard",
  gone: "gone",
  howItWorks: "how-it-works",
  testimonials: "testimonials",
  download: "download",
} as const;

export const NAV_LINKS = [
  { label: "Security", href: `/#${SECTION_IDS.security}` },
  { label: "How it works", href: `/#${SECTION_IDS.howItWorks}` },
  { label: "Support", href: "/support" },
] as const;

/* The message the page follows. No patient identifiers, on purpose. */
export const MESSAGE = {
  from: "Hospitalist, night shift",
  to: "Nephrology on call",
  text: "Bed 14, potassium 6.1 on the repeat. ECG is on the chart. Can you take a look before rounds?",
} as const;

/* One entry per beat of the journey, in page order. */
export const BEATS = [
  { state: "Composed", detail: "Voice note · 0:14 · draft" },
  { state: "Sealed", detail: "TLS 1.2+ · AES-256-GCM" },
  { state: "Routed", detail: "Internal Medicine → Nephrology" },
  { state: "Delivered", detail: "Delivered 02:14 · waiting" },
  { state: "Heard", detail: "Read 02:15 · transcribed" },
  { state: "Gone", detail: "Deleted after 24 hours" },
] as const;

export const SECURITY_FEATURES = [
  {
    title: "AES-256-GCM Encryption",
    description:
      "Military-grade field-level encryption. 96-bit GCM nonce with authenticated encryption for every message.",
  },
  {
    title: "TLS 1.2+ Transport",
    description:
      "All data in transit protected with TLS 1.2 or higher. HSTS enforced across all endpoints.",
  },
  {
    title: "Audited Access",
    description:
      "Message content is limited to a conversation's participants. Any administrative access needs approval and is written to an audit log.",
  },
  {
    title: "Audit Logging",
    description:
      "Comprehensive tamper-resistant audit trails. 6+ year retention for full HIPAA compliance.",
  },
  {
    title: "Device Security",
    description:
      "Root and jailbreak detection blocks compromised devices. PHI never touches an insecure environment.",
  },
  {
    title: "BAA Available",
    description:
      "Business Associate Agreements ready for your organization. Full HIPAA compliance documentation included.",
  },
] as const;

export const AUDIENCES = [
  { title: "Private clinics", size: "10–25 staff" },
  { title: "Medical practices", size: "26–100 staff" },
  { title: "Hospitals", size: "101–500 staff" },
  { title: "Health networks", size: "500+ staff" },
] as const;

export const DESTINATION = "Nephrology";

export const SPECIALTIES = [
  "Internal Medicine",
  "Family Practice",
  "Cardiology",
  "Pediatrics",
  "Oncology",
  "Emergency Medicine",
  "Nephrology",
  "Psychiatry",
  "Dermatology",
  "Radiology",
  "Orthopedics",
  "Neurology",
  "OB-GYN",
  "Urgent Care",
  "Nursing Teams",
  "Behavioral Health",
  "Home Health",
] as const;

export const RECEIPTS = [
  { label: "Sent", time: "02:14:07" },
  { label: "Delivered", time: "02:14:08" },
  { label: "Read", time: "02:15:31" },
] as const;

export const DISAPPEAR_OPTIONS = ["Off", "24 hours", "7 days", "30 days"] as const;

export const STEPS = [
  {
    title: "Sign up securely",
    description:
      "Phone OTP verification — no passwords to remember or leak. Your identity, verified in seconds.",
  },
  {
    title: "Create or join an organization",
    description:
      "Set up your clinic with invite codes and departments. Or join an existing organization instantly.",
  },
  {
    title: "Start communicating",
    description:
      "Send encrypted messages and voice notes. Everything HIPAA-compliant from message one.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief of Internal Medicine",
    org: "Pacific Health Group",
    quote:
      "Doqto replaced three different tools we were using. Secure messaging, voice notes, and transcription in one place saves our team hours every week.",
  },
  {
    name: "Dr. Marcus Webb",
    role: "Practice Owner",
    org: "Webb Family Medicine",
    quote:
      "Finally, a messaging platform that takes HIPAA seriously without making it painful. Our staff actually enjoys using it.",
  },
  {
    name: "Dr. Priya Patel",
    role: "Director of Nursing",
    org: "Meridian Hospital System",
    quote:
      "The voice messaging with auto-transcription has been a game changer for our on-call nurses. Fast, secure, and searchable.",
  },
] as const;
