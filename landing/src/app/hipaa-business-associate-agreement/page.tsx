import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE_URL } from "@/lib/constants";

const PATH = "/hipaa-business-associate-agreement";
const TITLE = "HIPAA Business Associates and BAA Requirements, Explained";
const DESCRIPTION =
  "Who counts as a business associate under HIPAA, when you need a Business Associate Agreement, what the BAA must contain, and what business associates are directly liable for.";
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

// A guide, not a sales page. Same rules as /hipaa-compliant-texting:
// - Citations are to 45 CFR Parts 160 and 164 as published; keep them exact.
// - Anything about Doqto must already be on /hipaa or /baa.
// - No penalty figures: HHS adjusts them for inflation every year, and a
//   stale number on a compliance page is worse than none.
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
        {
          "@type": "ListItem",
          position: 2,
          name: "Business associates and BAAs",
          item: `${SITE_URL}${PATH}`,
        },
      ],
    },
  ],
};

const h2 = "text-xl font-semibold text-ink mb-4";
const p = "text-ink-soft leading-relaxed mb-4";
const ul = "list-disc pl-6 space-y-2 text-ink-soft leading-relaxed mb-4";
const ol = "list-decimal pl-6 space-y-2 text-ink-soft leading-relaxed mb-4";
const b = "text-ink";
const a = "text-primary hover:underline";

export default function BusinessAssociateGuide() {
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
            / <span aria-current="page">Business associates and BAAs</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-4">
            What is a business associate? HIPAA BAA requirements explained
          </h1>
          <p className="text-ink-soft mb-12">
            A plain-language guide for practices, hospitals and the vendors
            who work with them. Updated December 2026.
          </p>

          <section className="mb-10">
            <h2 className={h2}>The short answer</h2>
            <p className={p}>
              A business associate is a person or company outside your
              workforce that handles protected health information (PHI) on
              your behalf: your billing company, your IT provider, your cloud
              host, your messaging app. Before any PHI reaches them, HIPAA
              requires a written contract, the Business Associate Agreement
              (BAA), that binds them to protect it.
            </p>
            <p className={p}>
              Two things follow from that. If a vendor stores or processes
              PHI for you, you need a BAA with them, however secure their
              product is. And if you are that vendor, you carry HIPAA
              obligations of your own, not just contractual ones.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>The definition</h2>
            <p className={p}>
              HIPAA defines a business associate in 45 CFR §160.103. In
              short, it is anyone who, on behalf of a covered entity (a health
              plan, a healthcare clearinghouse, or a provider that bills
              electronically):
            </p>
            <ul className={ul}>
              <li>
                <span className={b}>creates, receives, maintains or transmits
                PHI</span> for a function or activity HIPAA regulates, such as
                claims processing, billing, data analysis, utilization review
                or quality assurance; or
              </li>
              <li>
                <span className={b}>provides services involving PHI</span>:
                legal, actuarial, accounting, consulting, data aggregation,
                management, administrative, accreditation or financial
                services.
              </li>
            </ul>
            <p className={p}>
              The word that catches most vendors is <em>maintains</em>. A
              company does not need to look at PHI to be a business
              associate; storing it is enough. HHS has said this applies to
              cloud providers even when the data is encrypted and the provider
              holds no key.
            </p>
            <p className={p}>
              The definition also covers{" "}
              <span className={b}>subcontractors</span>: a vendor that
              handles PHI for a business associate is itself a business
              associate, all the way down the chain.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Who is a business associate, and who is not</h2>
            <p className={p}>Usually a business associate:</p>
            <ul className={ul}>
              <li>Billing, coding and revenue-cycle companies</li>
              <li>
                EHR, practice-management and secure messaging vendors that
                host your data
              </li>
              <li>Cloud hosting, backup and data-storage providers</li>
              <li>Managed IT and cybersecurity firms with access to systems holding PHI</li>
              <li>Transcription and answering services</li>
              <li>
                Lawyers, accountants and consultants whose work involves PHI
              </li>
              <li>Shredding and record-destruction companies</li>
            </ul>
            <p className={p}>Usually not a business associate:</p>
            <ul className={ul}>
              <li>
                <span className={b}>Your own workforce</span>: employees,
                volunteers and trainees under your direct control.
              </li>
              <li>
                <span className={b}>Other providers treating the same
                patient</span>. A referral to a cardiologist is a disclosure
                for treatment, not a business associate relationship.
              </li>
              <li>
                <span className={b}>Pure conduits</span> that carry data
                without storing it beyond what transmission needs, such as the
                postal service or an internet service provider. The exception
                is narrow, and HHS has said it does not cover services that
                keep PHI.
              </li>
              <li>
                <span className={b}>People with incidental exposure</span>,
                such as a cleaning crew or an electrician who might glimpse a
                chart while working.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={h2}>What a BAA must contain</h2>
            <p className={p}>
              45 CFR §164.504(e) lists what the agreement has to say. In plain
              terms, the business associate must:
            </p>
            <ol className={ol}>
              <li>
                Use and disclose PHI only as the contract allows or the law
                requires.
              </li>
              <li>
                Use appropriate safeguards and comply with the HIPAA Security
                Rule for electronic PHI.
              </li>
              <li>
                Report any use or disclosure the contract does not allow,
                including breaches of unsecured PHI and security incidents.
              </li>
              <li>
                Make sure its subcontractors agree in writing to the same
                restrictions.
              </li>
              <li>
                Help the covered entity meet patients&apos; rights: access to
                their records, amendment, and an accounting of disclosures.
              </li>
              <li>
                Follow the Privacy Rule for any of the covered entity&apos;s
                obligations it carries out.
              </li>
              <li>
                Make its internal practices, books and records available to
                HHS when asked.
              </li>
              <li>
                Return or destroy all PHI when the contract ends, where that is
                feasible, and keep protecting anything that cannot be.
              </li>
            </ol>
            <p className={p}>
              The contract must also let the covered entity terminate it if the
              business associate breaches a material term. HHS publishes{" "}
              <a
                href="https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html"
                className={a}
                rel="noopener"
              >
                sample BAA provisions
              </a>{" "}
              that many agreements start from.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Breach reporting under a BAA</h2>
            <p className={p}>
              When a business associate discovers a breach of unsecured PHI, it
              must notify the covered entity without unreasonable delay and no
              later than 60 calendar days after discovery (45 CFR §164.410),
              identifying the individuals affected where it can. The covered
              entity then notifies patients, HHS and, for larger breaches, the
              media. Many BAAs set a shorter deadline than the 60-day maximum,
              which is worth checking when you sign one.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Business associates are directly liable</h2>
            <p className={p}>
              Since the HITECH Act and the 2013 Omnibus Rule, business
              associates answer to HHS directly, not only to their customers
              through the contract. HHS has listed what it can hold them
              liable for, including:
            </p>
            <ul className={ul}>
              <li>failing to comply with the Security Rule;</li>
              <li>uses or disclosures of PHI that HIPAA does not permit;</li>
              <li>failing to notify the covered entity of a breach;</li>
              <li>failing to enter BAAs with their own subcontractors;</li>
              <li>
                failing to provide records to HHS during an investigation, or
                retaliating against someone who files a complaint.
              </li>
            </ul>
            <p className={p}>
              Covered entities stay responsible too. Sharing PHI with a vendor
              without a BAA is itself a violation, and HHS has fined providers
              for exactly that, even where no data was misused.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Before you sign: a short checklist</h2>
            <ul className={ul}>
              <li>
                Make a list of every vendor that touches PHI, including the
                ones nobody thinks of: the IT contractor, the backup service,
                the answering service, the messaging app.
              </li>
              <li>Have a signed BAA on file for each one before PHI flows.</li>
              <li>
                Ask each vendor which subcontractors handle your PHI and
                confirm they have BAAs with them.
              </li>
              <li>
                Check the breach-notification deadline and who pays for
                notification if the vendor is at fault.
              </li>
              <li>
                Check what happens to your data when the contract ends: how it
                is returned, and how and when it is destroyed.
              </li>
              <li>
                Review the list when you add or drop a vendor, and at least
                once a year as part of your risk analysis.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={h2}>How Doqto handles it</h2>
            <p className={p}>
              When a practice or hospital uses Doqto to discuss patient care,
              DOQTO LLC is its business associate. We sign a BAA with every
              covered entity before PHI is exchanged; our standard terms are on
              the{" "}
              <a href="/baa" className={a}>
                BAA page
              </a>
              .
            </p>
            <p className={p}>
              Down the chain, we hold BAAs with the subcontractors that touch
              PHI on our behalf: Amazon Web Services for hosting, databases,
              storage and key management, and Google Cloud for sign-in
              identity, which carries no message content. Push notifications
              through Apple and Google carry no PHI, so no agreement is needed
              with those services. The{" "}
              <a href="/hipaa" className={a}>
                HIPAA compliance page
              </a>{" "}
              covers the rest of our safeguards, including what is still in
              progress.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Common questions</h2>

            <h3 className="font-semibold text-ink mb-2">
              Do I need a BAA with another doctor I refer patients to?
            </h3>
            <p className={p}>
              No. Sharing PHI with another provider for treatment does not
              make them your business associate.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Is a vendor HIPAA compliant if it says it encrypts everything?
            </h3>
            <p className={p}>
              Encryption is one safeguard. If the vendor stores or processes
              your PHI, you still need a signed BAA with it, and it still has
              to meet the rest of the Security Rule.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Can a vendor refuse to sign a BAA?
            </h3>
            <p className={p}>
              Yes, and many consumer services do. If a vendor will not sign one,
              you cannot use it for PHI.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Does a BAA have to be a separate document?
            </h3>
            <p className={p}>
              No. The required terms can sit inside a broader contract, such as
              a vendor&apos;s terms of service, as long as all of them are
              there and the agreement binds both parties.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              What about texting and messaging apps?
            </h3>
            <p className={p}>
              A messaging app that keeps your messages on its servers is a
              business associate. Our{" "}
              <a href="/hipaa-compliant-texting" className={a}>
                guide to HIPAA-compliant texting
              </a>{" "}
              covers what else to look for.
            </p>
          </section>

          <p className="text-ink-soft text-sm leading-relaxed">
            This guide is general information, not legal advice. For
            decisions about your own organisation, talk to your privacy
            officer or a healthcare attorney. Questions about Doqto&apos;s
            BAA:{" "}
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
