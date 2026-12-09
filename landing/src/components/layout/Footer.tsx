import Link from "next/link";
import { SECTION_IDS, SOCIAL_LINKS, STORE_LINKS } from "@/lib/constants";

const groups = [
  {
    heading: "Product",
    links: [
      { label: "Security", href: `/#${SECTION_IDS.security}` },
      { label: "How it works", href: `/#${SECTION_IDS.howItWorks}` },
      { label: "For care teams", href: "/clinical-communication-software" },
      { label: "HIPAA texting guide", href: "/hipaa-compliant-texting" },
      { label: "BAA guide", href: "/hipaa-business-associate-agreement" },
      { label: "App Store", href: STORE_LINKS.appStore },
      { label: "Google Play", href: STORE_LINKS.googlePlay },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "BAA", href: "/baa" },
      { label: "HIPAA Compliance", href: "/hipaa" },
      { label: "Delete your account", href: "/delete-account" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Support", href: "/support" },
      { label: "lokesh@doqto.ai", href: "mailto:lokesh@doqto.ai" },
      { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
      { label: "Instagram", href: SOCIAL_LINKS.instagram },
      { label: "Facebook", href: SOCIAL_LINKS.facebook },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <p className="footer__brand">Doqto</p>
            <p className="footer__blurb">
              HIPAA-compliant healthcare messaging, encrypted in transit and at
              rest. Built for teams that care.
            </p>
          </div>

          {groups.map((group) => (
            <div key={group.heading}>
              <h2 className="label">{group.heading}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link href={link.href} className="link">
                        {link.label}
                      </Link>
                    ) : (
                      <a href={link.href} className="link">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__legal">
          <p>
            &copy; {new Date().getFullYear()} DOQTO LLC &middot; 11213 Delmar
            St, Leawood, KS 66211. All rights reserved.
          </p>
          <p className="label">HIPAA compliant &middot; AES-256 encrypted</p>
        </div>
      </div>
    </footer>
  );
}
