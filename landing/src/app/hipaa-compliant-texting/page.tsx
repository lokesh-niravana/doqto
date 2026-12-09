import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/constants";

const PATH = "/hipaa-compliant-texting";
const TITLE = "HIPAA-Compliant Texting: What the Rules Actually Require";
const DESCRIPTION =
  "Can clinicians text patient information under HIPAA? What a HIPAA compliant texting app must do, why SMS falls short, and a checklist for choosing one.";
const UPDATED = "2026-12-09";

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: `${TITLE} | Doqto`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: PATH,
    siteName: "Doqto",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
  },
};

// A guide, not a sales page. Rules of the road for editing it:
// - Regulation citations are to 45 CFR Part 164 as published; keep them exact.
// - Anything about Doqto itself must already be stated on /hipaa (which is
//   checked against docs/security.md). Never claim more here than there.
// - Where guidance has shifted over time (texting orders), say so and point
//   the reader at the source rather than stating a position as settled.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      datePublished: UPDATED,
      dateModified: UPDATED,
      mainEntityOfPage: `${SITE_URL}${PATH}`,
      image: `${SITE_URL}/og.png`,
      author: { "@type": "Organization", name: "DOQTO LLC", url: `${SITE_URL}/` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "HIPAA-compliant texting", item: `${SITE_URL}${PATH}` },
      ],
    },
  ],
};

const h2 = "text-xl font-semibold text-ink mb-4";
const p = "text-ink-soft leading-relaxed mb-4";
const ul = "list-disc pl-6 space-y-2 text-ink-soft leading-relaxed mb-4";
const b = "text-ink";
const a = "text-primary hover:underline";

export default function HipaaTextingGuide() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main id="main" className="doc">
        <article className="doc__inner">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-soft mb-6">
            <a href="/" className={a}>
              Home
            </a>{" "}
            / <span aria-current="page">HIPAA-compliant texting</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-4">
            HIPAA-compliant texting: what the rules actually require
          </h1>
          <p className="text-ink-soft mb-12">
            A plain-language guide for clinicians and practice managers.
            Updated December 2026.
          </p>

          <section className="mb-10">
            <h2 className={h2}>The short answer</h2>
            <p className={p}>
              HIPAA does not ban texting. Clinicians can message each other
              about patients, including names, results and images, as long as
              the messages travel through a system with the right safeguards
              and the company running that system has signed a Business
              Associate Agreement (BAA) with the practice or hospital.
            </p>
            <p className={p}>
              What usually fails the test is not texting itself but the tool:
              ordinary SMS, iMessage, WhatsApp and similar consumer apps were
              not built for protected health information (PHI), and their
              makers do not sign BAAs for them. That is why
              &ldquo;HIPAA-compliant texting&rdquo; in practice means a HIPAA
              compliant texting app: a secure messaging app that the
              organisation controls, built to handle patient data.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Is texting PHI allowed under HIPAA?</h2>
            <p className={p}>
              Yes. The HIPAA Privacy Rule allows providers to share PHI with
              each other for treatment without the patient&apos;s
              authorization (45 CFR §164.506(c)). A message from a hospitalist
              to the nephrologist on call about a patient&apos;s potassium is
              exactly that kind of disclosure.
            </p>
            <p className={p}>
              The HIPAA Security Rule then governs <em>how</em> electronic PHI
              is handled. It is deliberately technology-neutral: it never
              mentions texting, apps or any product. Instead it sets
              safeguards that any system holding or transmitting electronic
              PHI has to meet, and expects each organisation to assess its own
              risks. So the useful question is not &ldquo;is texting
              allowed?&rdquo; but &ldquo;does this messaging system meet the
              Security Rule, and do we have a BAA for it?&rdquo;
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>What the Security Rule asks of a messaging app</h2>
            <p className={p}>
              The technical safeguards in 45 CFR §164.312 map neatly onto a
              messaging tool:
            </p>
            <figure className="mb-6">
              <picture>
                <source
                  media="(max-width: 640px)"
                  srcSet="/guides/hipaa-texting-safeguards-mobile.svg"
                  width={360}
                  height={600}
                />
                <img
                src="/guides/hipaa-texting-safeguards.svg"
                width={760}
                height={420}
                loading="lazy"
                alt="Diagram of a message travelling encrypted from one clinician's phone to another's, surrounded by the five HIPAA Security Rule technical safeguards (access control, authentication, audit controls, integrity and transmission security), all under a Business Associate Agreement with the app vendor."
                className="w-full h-auto rounded-2xl"
              />
              </picture>
              <figcaption className="text-sm text-ink-soft mt-2">
                The five technical safeguards a HIPAA compliant texting app has
                to meet, under a signed BAA.
              </figcaption>
            </figure>
            <ul className={ul}>
              <li>
                <span className={b}>Access control</span> (§164.312(a)): every
                user has a unique identity, and only authorised people can
                read messages. Automatic logoff and encryption are listed here
                as &ldquo;addressable&rdquo;.
              </li>
              <li>
                <span className={b}>Audit controls</span> (§164.312(b)): the
                system records who did what, so access to PHI can be reviewed.
              </li>
              <li>
                <span className={b}>Integrity</span> (§164.312(c)): messages
                cannot be altered or destroyed without that being detectable.
              </li>
              <li>
                <span className={b}>Person or entity authentication</span>{" "}
                (§164.312(d)): the system verifies that a user is who they
                claim to be before granting access.
              </li>
              <li>
                <span className={b}>Transmission security</span> (§164.312(e)):
                messages are protected against interception on the way, with
                encryption again listed as addressable.
              </li>
            </ul>
            <p className={p}>
              &ldquo;Addressable&rdquo; is often misread as optional. It is
              not: an organisation must implement the safeguard, or document
              why it is not reasonable and what equivalent measure it uses
              instead. A phone app carries PHI over the internet. For that, it
              is hard to justify anything less than encryption in transit and
              at rest. HHS has also proposed making encryption a firm
              requirement (proposed rule, January 2025). Check whether that
              change has been finalised when you review your policies.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>The Business Associate Agreement</h2>
            <p className={p}>
              Any vendor that creates, receives, maintains or transmits PHI on
              a covered entity&apos;s behalf is a business associate, and HIPAA
              requires a written agreement with it before PHI is shared
              (45 CFR §164.502(e) and §164.504(e)). The BAA commits the vendor
              to safeguard the data, report breaches and pass the same duties
              on to its own subcontractors.
            </p>
            <p className={p}>
              A messaging app that stores your messages on its servers is a
              business associate. The &ldquo;conduit&rdquo; exception, which
              covers services that only carry data without keeping it (the
              postal service, a phone carrier&apos;s network), is narrow, and
              HHS has said it does not extend to services that store PHI.
              No BAA, no PHI, however good the encryption. Our{" "}
              <a href="/hipaa-business-associate-agreement" className={a}>
                guide to business associates and BAAs
              </a>{" "}
              covers what the agreement must contain.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Why regular texting and consumer apps fall short</h2>
            <ul className={ul}>
              <li>
                <span className={b}>SMS</span>, the standard text messages
                every phone sends, is not encrypted end to end,
                passes through and is stored by carriers, and sits in plain
                view in the phone&apos;s messages app and its backups. There is
                no audit trail and no way to pull a message back from a lost
                phone.
              </li>
              <li>
                <span className={b}>iMessage, WhatsApp and Signal</span> encrypt
                messages well, but encryption is only one safeguard. Their
                makers do not sign BAAs for these consumer services, the
                organisation has no administrative control over accounts, there
                is no audit log it can review, and messages often end up in
                personal cloud backups.
              </li>
              <li>
                <span className={b}>Personal phones</span> leave with the
                person. When a resident rotates out or a nurse changes jobs,
                every conversation goes with them unless the organisation can
                revoke access.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={h2}>What to look for in a HIPAA compliant texting app</h2>
            <p className={p}>
              Use this checklist to compare tools that promise HIPAA compliant
              text messages for healthcare communication:
            </p>
            <ul className={ul}>
              <li>The vendor signs a BAA before you send any PHI.</li>
              <li>Messages are encrypted in transit and at rest.</li>
              <li>Every user is individually identified and verified.</li>
              <li>
                There is an audit log of sign-ins, access and administrative
                actions, kept long enough to support an investigation.
              </li>
              <li>
                Administrators can add and remove users, and revoke sessions on
                a lost or stolen device.
              </li>
              <li>
                Message retention can be set to match your policy, with legal
                holds when needed.
              </li>
              <li>
                Notifications on the lock screen do not show message content or
                patient data.
              </li>
              <li>
                The app can be locked behind the device&apos;s passcode or
                biometrics.
              </li>
              <li>
                The vendor is clear about where data is hosted, which
                subcontractors touch PHI, and what is still on its roadmap.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={h2}>The app is only half of it</h2>
            <p className={p}>
              No app makes an organisation HIPAA compliant on its own. The
              Security Rule also expects a risk analysis, written policies and
              workforce training. For texting, that usually means a short
              policy on how staff securely text each other: which tool is
              approved, what may be sent
              (minimum necessary), device passcodes, what to do when a phone
              is lost, and removing access when someone leaves.
            </p>
            <p className={p}>
              <span className={b}>Orders</span> deserve their own line in that
              policy. CMS and The Joint Commission have both issued guidance on
              texting patient orders, and their positions have changed over
              the years. Check their current guidance and your own
              organisation&apos;s rules before entering orders by message
              rather than through the EHR.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>How Doqto approaches it</h2>
            <p className={p}>
              Doqto is HIPAA compliant messaging for physicians and healthcare
              teams. In brief:
            </p>
            <ul className={ul}>
              <li>
                DOQTO LLC signs a{" "}
                <a href="/baa" className={a}>
                  Business Associate Agreement
                </a>{" "}
                with every covered entity before PHI is exchanged, and holds
                BAAs with the subcontractors that touch PHI.
              </li>
              <li>
                Messages, captions and voice-note transcripts are encrypted
                with AES-256-GCM before they reach the database, with a
                separate key for each organisation; all connections use TLS
                1.2 or newer.
              </li>
              <li>
                Sign-ins, reads and administrative actions go to a
                tamper-evident audit log kept for at least six years.
              </li>
              <li>
                Sessions can be reviewed and signed out remotely, the app can
                be locked behind biometrics, and push notifications never
                contain message content.
              </li>
              <li>
                Organisations set retention periods and legal holds.
              </li>
            </ul>
            <p className={p}>
              Messages are not end-to-end encrypted, and parts of our own
              compliance programme are still being completed. The{" "}
              <a href="/hipaa" className={a}>
                HIPAA compliance page
              </a>{" "}
              lists what is in place and what is in progress, without
              rounding up.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Common questions</h2>

            <h3 className="font-semibold text-ink mb-2">
              Is iMessage HIPAA compliant?
            </h3>
            <p className={p}>
              Not for PHI in a practice setting. It is encrypted, but Apple
              does not sign a BAA for iMessage and the organisation gets no
              audit trail or account control.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Is WhatsApp HIPAA compliant?
            </h3>
            <p className={p}>
              For the same reasons, no. End-to-end encryption protects the
              message in transit, but without a BAA, administrative control and
              audit logs the other safeguards are missing.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Does encryption alone make an app HIPAA compliant?
            </h3>
            <p className={p}>
              No. Encryption covers transmission security and part of access
              control. The Security Rule also expects unique user identities,
              authentication, audit controls and integrity protection, and the
              vendor needs to sign a BAA.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Do I need the patient&apos;s consent to text a colleague about
              their care?
            </h3>
            <p className={p}>
              Not under HIPAA. Disclosures between providers for treatment are
              permitted without authorization (45 CFR §164.506(c)). State law
              or your organisation&apos;s policy may add requirements for some
              kinds of information, such as substance-use treatment records.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Can I text patients?
            </h3>
            <p className={p}>
              Patients can ask to be contacted in a particular way, and HHS
              guidance allows providers to honour a patient&apos;s informed
              preference for less secure channels. That is a separate
              question from clinician-to-clinician messaging, which is what
              Doqto is for.
            </p>
          </section>

          <p className="text-ink-soft text-sm leading-relaxed">
            This guide is general information, not legal advice. For
            decisions about your own organisation, talk to your privacy
            officer or a healthcare attorney. Questions about Doqto:{" "}
            <a href="mailto:compliance@doqto.ai" className={a}>
              compliance@doqto.ai
            </a>
            .
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
