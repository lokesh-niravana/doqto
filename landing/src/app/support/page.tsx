import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/support" },
  title: "Support | Doqto",
  description:
    "How to reach the Doqto team, and answers to the most common questions about signing in, NPI verification, notifications and your account.",
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "I did not receive my verification code.",
    a: (
      <>
        Codes arrive by SMS within a minute. Check that the number you entered
        is a US mobile number and that your carrier does not block short-code
        messages. If a second attempt fails, email us the last four digits of
        your number and we will look at the delivery log.
      </>
    ),
  },
  {
    q: "My NPI is not found or shows someone else.",
    a: (
      <>
        Doqto verifies physicians against the federal NPPES registry. A brand
        new NPI can take a few days to appear there, and a registry entry that
        still shows a previous name or practice will show that way in Doqto
        until NPPES is updated. Email us with your NPI and we will check the
        record with you.
      </>
    ),
  },
  {
    q: "I am not getting notifications.",
    a: (
      <>
        Open <span className="text-ink">Settings</span> in the app and make
        sure notifications are on, then check your phone&apos;s Settings for
        Doqto. Focus modes and battery savers can delay messages; allowing
        Doqto to run in the background fixes that.
      </>
    ),
  },
  {
    q: "How do I join my practice or hospital?",
    a: (
      <>
        Go to <span className="text-ink">My Org</span> and search for your
        organization, or enter the invite code your administrator shared. An
        administrator approves new members; until then you can still message
        connected colleagues.
      </>
    ),
  },
  {
    q: "I lost my phone or got a new one.",
    a: (
      <>
        Install Doqto on the new phone and sign in with the same number; if
        two-step verification is on, you will also enter your PIN. Then, on any
        phone where you are still signed in, open <span className="text-ink">Settings</span>,{" "}
        <span className="text-ink">Account</span>, <span className="text-ink">Linked devices</span> and sign out
        the lost one. The next time it connects, Doqto erases its messages and
        media from that phone. If you have no other signed-in device, email us
        and we will sign it out for you.
      </>
    ),
  },
  {
    q: "I changed my phone number.",
    a: (
      <>
        Open <span className="text-ink">Settings</span>, <span className="text-ink">Account</span>,{" "}
        <span className="text-ink">Change number</span> while you are signed in, and
        verify the new number by SMS. It cannot already belong to another
        Doqto account. Your chats, connections and organizations stay with
        you.
      </>
    ),
  },
  {
    q: "How can I add extra protection to my account?",
    a: (
      <>
        Turn on <span className="text-ink">Two-step verification</span> under{" "}
        <span className="text-ink">Settings</span>, <span className="text-ink">Account</span> to require a PIN
        whenever your number is used to sign in on a new device. Turn on{" "}
        <span className="text-ink">App lock</span> under <span className="text-ink">Settings</span> to ask for
        Face ID, Touch ID or your passcode each time you come back to the app.
      </>
    ),
  },
  {
    q: "Why can't I copy text or take screenshots in some chats?",
    a: (
      <>
        Your organization&apos;s administrators set policies for its chats,
        including copying, screenshots, saving media and forwarding outside
        the organization. You can see them under{" "}
        <span className="text-ink">My Org</span>; ask an administrator if one needs changing.
      </>
    ),
  },
  {
    q: "How do disappearing messages work?",
    a: (
      <>
        Each chat can delete messages automatically after 24 hours, 7 days or
        30 days, or keep them. Set it in the chat&apos;s info screen, or choose
        a default for new chats under <span className="text-ink">Settings</span>,{" "}
        <span className="text-ink">Privacy</span>. Your organization may set a default for its
        group chats, and its retention rules and legal holds still apply.
      </>
    ),
  },
  {
    q: "How do I get a copy of my account information?",
    a: (
      <>
        Open <span className="text-ink">Settings</span>, <span className="text-ink">Account</span>,{" "}
        <span className="text-ink">Request account info</span>. You get a download of your
        profile, settings, organizations, connections and groups. It does not
        include messages.
      </>
    ),
  },
  {
    q: "Does Doqto cost anything?",
    a: (
      <>
        Doqto is free for verified physicians. For a Business Associate
        Agreement or to set up your organization, email{" "}
        <a href="mailto:compliance@doqto.ai" className="text-primary">
          compliance@doqto.ai
        </a>
        .
      </>
    ),
  },
  {
    q: "How do I report a message or block someone?",
    a: (
      <>
        Long-press any message and choose{" "}
        <span className="text-ink">Report</span>. On a doctor&apos;s profile,
        the <span className="text-ink">...</span> menu offers{" "}
        <span className="text-ink">Report</span> and{" "}
        <span className="text-ink">Block</span>. Reports go to your
        organization&apos;s administrators and to the Doqto team, and blocking
        is never visible to the other person.
      </>
    ),
  },
  {
    q: "How do I delete my account?",
    a: (
      <>
        Open <span className="text-ink">Settings</span>, tap{" "}
        <span className="text-ink">Delete account</span> and confirm. The
        account is deleted immediately. Details, including how to delete
        without access to the app, are on the{" "}
        <a href="/delete-account" className="text-primary">
          account deletion page
        </a>
        .
      </>
    ),
  },
];

export default function SupportPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="doc">
        <div className="doc__inner">
          <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-4">
            Support
          </h1>
          <p className="text-ink-soft mb-12">
            Doqto is made by DOQTO LLC in Leawood, Kansas. A person on the team
            reads every message.
          </p>

          <section className="mb-12">
            <h2 className="text-xl font-semibold text-ink mb-4">Contact us</h2>
            <ul className="space-y-3 text-ink-soft leading-relaxed">
              <li>
                <span className="text-ink">Email:</span>{" "}
                <a href="mailto:support@doqto.ai" className="text-primary">
                  support@doqto.ai
                </a>
                . We reply within one business day, usually faster.
              </li>
              <li>
                <span className="text-ink">Privacy and data requests:</span>{" "}
                <a href="mailto:privacy@doqto.ai" className="text-primary">
                  privacy@doqto.ai
                </a>
                .
              </li>
              <li>
                <span className="text-ink">Security issues:</span> email{" "}
                <a
                  href="mailto:support@doqto.ai?subject=Security%20report"
                  className="text-primary"
                >
                  support@doqto.ai
                </a>{" "}
                with &quot;Security report&quot; in the subject. We acknowledge
                reports within one business day and do not pursue researchers
                who report in good faith.
              </li>
              <li>
                Doqto is not for emergencies. If a patient needs urgent care,
                use your local emergency number.
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-xl font-semibold text-ink mb-6">
              Common questions
            </h2>
            <div className="space-y-8">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="font-semibold text-ink mb-2">{f.q}</h3>
                  <p className="text-ink-soft leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-ink mb-4">
              When you write to us
            </h2>
            <p className="text-ink-soft leading-relaxed">
              Include the phone number on your account, your device model and
              operating system version, and what you expected to happen. Please
              do not include patient information in email; if the question
              involves a specific message, tell us the time it was sent and we
              will take it from there inside the app&apos;s audit tools.
            </p>
          </section>

          <p className="text-ink-soft leading-relaxed">
            See also the{" "}
            <a href="/privacy" className="text-primary">
              Privacy Policy
            </a>
            , the{" "}
            <a href="/terms" className="text-primary">
              Terms of Service
            </a>{" "}
            and our{" "}
            <a href="/hipaa" className="text-primary">
              HIPAA compliance
            </a>{" "}
            page.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
