import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreButtons from "@/components/ui/StoreButtons";
import { SITE_URL } from "@/lib/constants";

const PATH = "/clinical-communication-software";
const TITLE = "Clinical Communication Software for Care Teams";
const DESCRIPTION =
  "Doqto is secure clinical communication software for physicians and care teams: messaging, voice notes, groups and organisation controls, with a BAA. Free for verified physicians.";

export const metadata: Metadata = {
  alternates: { canonical: PATH },
  title: `${TITLE} | Doqto`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: PATH,
    siteName: "Doqto",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: TITLE }],
  },
};

// Product page. Every feature named here exists in doqto_app today (checked
// against lib/core/constants/strings.dart and the screens that use it), and
// every security statement is already on /hipaa. Do not add a feature to
// this page before it ships, and do not name a competitor.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Clinical communication software",
          item: `${SITE_URL}${PATH}`,
        },
      ],
    },
  ],
};

const h2 = "text-xl font-semibold text-ink mb-4";
const p = "text-ink-soft leading-relaxed mb-4";
const ul = "list-disc pl-6 space-y-2 text-ink-soft leading-relaxed mb-4";
const b = "text-ink";
const a = "text-primary hover:underline";

export default function ClinicalCommunicationPage() {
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
            / <span aria-current="page">Clinical communication software</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-4">
            Clinical communication software for care teams
          </h1>
          <p className="text-ink-soft mb-8">
            Doqto gives physicians and the care teams around them one secure
            place to message about patient care, on iPhone and Android, under a
            Business Associate Agreement.
          </p>
          <div className="mb-12">
            <StoreButtons />
          </div>

          <section className="mb-10">
            <h2 className={h2}>What clinical communication software is for</h2>
            <p className={p}>
              Care is a team sport played across shifts, floors and buildings.
              The hospitalist needs nephrology&apos;s opinion now; the clinic
              needs to tell the on-call physician that a result came back; a
              group of residents needs to hand over twelve patients at 7 a.m.
              Most of that still happens over pagers, phone tag and personal
              texting apps that were never meant to carry patient information.
            </p>
            <p className={p}>
              Clinical communication software replaces that patchwork with one
              tool built for it: every clinician individually verified,
              messages encrypted and audited, and the organisation, not each
              person&apos;s phone, in control of the record. Doqto is that tool
              for teams that want it on the phones they already carry, without
              an enterprise rollout.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Messaging that fits clinical work</h2>
            <ul className={ul}>
              <li>
                <span className={b}>One-to-one and group chats</span> for
                consults, handovers and whole services, with replies,
                @mentions, reactions and forwarding.
              </li>
              <li>
                <span className={b}>Voice notes with transcripts</span>. Record
                a fourteen-second update between patients; the recipient can
                listen or read. Transcription runs on the phone itself, never
                on a third-party speech service.
              </li>
              <li>
                <span className={b}>Photos, videos and documents</span>, kept
                inside the app rather than in the camera roll unless your
                organisation allows saving.
              </li>
              <li>
                <span className={b}>Read receipts</span>, including who has
                read a message in a group, so you know the update landed.
              </li>
              <li>
                <span className={b}>Scheduled messages</span> for reminders and
                handovers that should arrive at a set time.
              </li>
              <li>
                <span className={b}>Polls and pinned messages</span> for
                rotas, decisions and the one instruction everyone needs to
                see.
              </li>
              <li>
                <span className={b}>Admin-only groups</span> for announcements
                that should not turn into a thread.
              </li>
              <li>
                <span className={b}>Disappearing messages</span>, off or set
                to 24 hours, 7 days or 30 days per chat.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Know who you are talking to</h2>
            <p className={p}>
              Physicians are verified against the US NPPES NPI registry when
              they sign up, and sign-in is by phone, Apple or Google identity,
              so there are no passwords to share or leak. Colleagues can be
              found by name or NPI and connected with directly, which makes
              cross-practice consults as easy as messaging your own team.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Controls for the organisation</h2>
            <p className={p}>
              A practice, hospital or health network creates its organisation
              in Doqto and brings people in with an invite code; admins approve
              access requests. Organisation admins then set the policies that
              apply to their chats:
            </p>
            <ul className={ul}>
              <li>whether message text can be copied;</li>
              <li>
                whether screenshots are blocked (where the device allows it,
                and audited where it does not);
              </li>
              <li>whether messages can be forwarded outside the organisation;</li>
              <li>whether photos and documents can be saved or shared;</li>
              <li>the default disappearing timer for new group chats;</li>
              <li>how long messages are kept, and legal holds when needed.</li>
            </ul>
            <p className={p}>
              Members can report a message to their organisation&apos;s
              admins, and sessions on a lost phone can be signed out remotely.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Security and HIPAA</h2>
            <p className={p}>
              HIPAA compliant messaging takes more than encryption: a signed
              BAA, audit trails and organisation controls as well. Doqto
              provides all of them:
            </p>
            <ul className={ul}>
              <li>
                DOQTO LLC signs a{" "}
                <a href="/baa" className={a}>
                  Business Associate Agreement
                </a>{" "}
                with every covered entity before PHI is exchanged.
              </li>
              <li>
                Messages, captions and transcripts are encrypted with
                AES-256-GCM before they are stored, with a separate key per
                organisation; every connection uses TLS 1.2 or newer.
              </li>
              <li>
                A tamper-evident audit log of sign-ins, reads and
                administrative actions, kept for at least six years.
              </li>
              <li>
                Push notifications never contain message content, and the apps
                carry no analytics or crash-reporting SDKs.
              </li>
              <li>The app can be locked behind the device&apos;s biometrics.</li>
            </ul>
            <p className={p}>
              Messages are not end-to-end encrypted, and some parts of our
              compliance programme are still being completed. The{" "}
              <a href="/hipaa" className={a}>
                HIPAA compliance page
              </a>{" "}
              sets out what is in place and what is in progress.
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Who it is for</h2>
            <ul className={ul}>
              <li>
                <span className={b}>Private clinics</span> that want to get
                patient conversations off personal phones.
              </li>
              <li>
                <span className={b}>Medical practices</span> coordinating
                physicians across sites and specialties.
              </li>
              <li>
                <span className={b}>Hospitals</span> where consults and
                handovers cross departments and shifts.
              </li>
              <li>
                <span className={b}>Health networks</span> connecting
                clinicians who refer to each other.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Getting started</h2>
            <ol className="list-decimal pl-6 space-y-2 text-ink-soft leading-relaxed mb-4">
              <li>
                Download Doqto and sign up with your phone number, Apple or
                Google account.
              </li>
              <li>Physicians confirm their NPI so colleagues can trust them.</li>
              <li>
                Create your organisation, or join one with an invite code from
                your admin.
              </li>
              <li>Start messaging.</li>
            </ol>
            <p className={p}>
              Doqto is free for verified physicians. For a BAA or to set up an
              organisation, email{" "}
              <a href="mailto:compliance@doqto.ai" className={a}>
                compliance@doqto.ai
              </a>
              .
            </p>
          </section>

          <section className="mb-10">
            <h2 className={h2}>Common questions</h2>

            <h3 className="font-semibold text-ink mb-2">
              Does Doqto replace our EHR?
            </h3>
            <p className={p}>
              No. Doqto is for the conversations around care: consults,
              handovers, questions and updates. The patient record stays in
              your EHR.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Can we use it with clinicians outside our organisation?
            </h3>
            <p className={p}>
              Yes. Verified physicians can connect across organisations, and
              your admins decide whether organisation messages may be
              forwarded outside it.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              Is it for messaging patients?
            </h3>
            <p className={p}>
              No. Doqto is built for clinician-to-clinician communication.
            </p>

            <h3 className="font-semibold text-ink mb-2">
              What does HIPAA require of a tool like this?
            </h3>
            <p className={p}>
              Our guides cover it in plain language:{" "}
              <a href="/hipaa-compliant-texting" className={a}>
                HIPAA-compliant texting
              </a>{" "}
              and{" "}
              <a href="/hipaa-business-associate-agreement" className={a}>
                business associates and BAAs
              </a>
              .
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
