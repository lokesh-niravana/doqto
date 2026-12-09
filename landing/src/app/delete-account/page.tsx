import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/delete-account" },
  title: "Delete your account | Doqto",
  description:
    "How to delete your Doqto account and what happens to your data when you do.",
};

export default function DeleteAccountPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="doc">
        <div className="doc__inner">
          <h1 className="text-4xl sm:text-5xl font-bold text-ink mb-4">
            Delete your Doqto account
          </h1>
          <p className="text-ink-soft mb-12">
            You can delete your account at any time from inside the app. No
            email or support ticket is needed.
          </p>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-ink mb-4">
              <span className="text-primary mr-2">1.</span>Delete from the app
            </h2>
            <ol className="list-decimal pl-6 space-y-2 text-ink-soft leading-relaxed">
              <li>Open Doqto and sign in.</li>
              <li>
                Go to <span className="text-ink">Profile</span>, then{" "}
                <span className="text-ink">Settings</span>.
              </li>
              <li>
                Tap <span className="text-ink">Delete account</span>.
              </li>
              <li>
                Type <span className="text-ink">DELETE</span> to confirm. The
                account is deleted immediately and you are signed out.
              </li>
            </ol>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-ink mb-4">
              <span className="text-primary mr-2">2.</span>Can&apos;t access the
              app?
            </h2>
            <p className="text-ink-soft leading-relaxed">
              Email{" "}
              <a href="mailto:privacy@doqto.ai" className="text-primary">
                privacy@doqto.ai
              </a>{" "}
              from the address or phone number on your account and we will
              delete it within 30 days.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-ink mb-4">
              <span className="text-primary mr-2">3.</span>What is deleted
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-ink-soft leading-relaxed">
              <li>
                Your profile: name, phone number, email, NPI, specialty,
                photo and bio.
              </li>
              <li>
                Your messages, voice notes and transcripts, attachments,
                scheduled messages and read receipts.
              </li>
              <li>
                Your connections, invitations, group and organization
                memberships, notification settings and device push tokens.
              </li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-ink mb-4">
              <span className="text-primary mr-2">4.</span>What is kept
            </h2>
            <p className="text-ink-soft leading-relaxed">
              Doqto is a HIPAA-regulated service. Security audit records (for
              example, the timestamp of the deletion itself) are retained for
              six years as required by 45 CFR §164.316(b)(2); they are linked
              to an anonymised account record that no longer holds your name,
              phone number, email or NPI. If your organisation has placed
              conversations under a legal hold, your messages in those
              conversations are hidden from other participants but preserved
              until the hold is lifted, and are then erased. Nothing else is
              kept.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-xl font-semibold text-ink mb-4">
              <span className="text-primary mr-2">5.</span>Common questions
            </h2>
            <div className="space-y-6 text-ink-soft leading-relaxed">
              <div>
                <h3 className="font-medium text-ink mb-1">
                  Should I save anything first?
                </h3>
                <p>
                  You can download your account information first from{" "}
                  <span className="text-ink">Settings</span>,{" "}
                  <span className="text-ink">Account</span>,{" "}
                  <span className="text-ink">Request account info</span>: your
                  profile, settings, organisations, connections and groups.
                  Messages are not included in that download and cannot be
                  recovered after deletion.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-ink mb-1">
                  I lost my phone. Do I need to delete my account?
                </h3>
                <p>
                  No. Sign in on another phone and sign the lost one out under{" "}
                  <span className="text-ink">Settings</span>,{" "}
                  <span className="text-ink">Account</span>,{" "}
                  <span className="text-ink">Linked devices</span>. Doqto erases
                  its messages and media from the lost phone the next time it
                  connects, and your account stays intact.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-ink mb-1">
                  Does uninstalling the app delete my account?
                </h3>
                <p>
                  No. Removing Doqto from your phone leaves your account and
                  messages in place, and colleagues can still message you. Use{" "}
                  <span className="text-ink">Delete account</span> in Settings
                  to remove it.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-ink mb-1">
                  What happens to my paid subscription?
                </h3>
                <p>
                  It depends on where you subscribed. A subscription bought on
                  the Doqto website is cancelled automatically when you delete
                  your account, so you are not charged again.
                </p>
                <p className="mt-2">
                  A subscription bought in the iPhone app is billed by Apple,
                  and Apple does not let us cancel it for you. Cancel it before
                  or after deleting your account in your iPhone&apos;s{" "}
                  <span className="text-ink">Settings</span>: tap your name,
                  then <span className="text-ink">Subscriptions</span>, then
                  Doqto. Deleting the app or the account alone does not stop
                  Apple&apos;s billing.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-ink mb-1">
                  What do my colleagues see?
                </h3>
                <p>
                  You disappear from colleague search straight away, your
                  connections and group memberships end, and the messages you
                  sent are removed from their conversations, except where your
                  organisation has placed a legal hold as described above.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-ink mb-1">
                  Can I undo it, or sign up again later?
                </h3>
                <p>
                  Deletion cannot be undone and the deleted account cannot be
                  signed in to. You can sign up again with the same phone
                  number or Google or Apple account, but that creates a new,
                  empty account: none of your old profile, connections or
                  messages come back.
                </p>
              </div>
            </div>
          </section>

          <p className="text-ink-soft leading-relaxed">
            Questions about your data? Visit{" "}
            <a href="/support" className="text-primary">
              Support
            </a>{" "}
            or email{" "}
            <a href="mailto:privacy@doqto.ai" className="text-primary">
              privacy@doqto.ai
            </a>
            . See the{" "}
            <a href="/privacy" className="text-primary">
              Privacy Policy
            </a>{" "}
            for full details.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
