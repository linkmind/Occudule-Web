import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SectionHeader } from "@/components/SectionHeader";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your Occudule account — Occudule",
  description:
    "How to delete your Occudule account and what Outvblue Technology Inc. deletes or keeps.",
};

const steps = [
  "Open the Occudule app and sign in.",
  "Open Profile, then Settings.",
  "Under Account, tap Delete account.",
  "Confirm. Deletion starts immediately and cannot be undone.",
];

const deleted = [
  "Your Occudule account, name, and email address",
  "Child profiles on that account, including names, grades, and grade start dates",
  "School emails stored in Occudule, events, to-dos, and journey records",
  "Photos you added in the app",
  "Connected Google or Microsoft access used for mail, calendar, or contacts",
  "The subscription record Occudule keeps for that account",
];

const kept = [
  "Billing records we must keep for tax or legal reasons",
  "Copies in backups until those backups are overwritten",
  "Crash reports already sent to Google, if you had turned crash reporting on, kept under Google’s retention",
  "Live-chat transcripts already held by Zoho, kept under Zoho’s retention",
  "Purchase history at Google Play or the Apple App Store. Those stores keep their own records. Deleting your Occudule account does not cancel a store subscription.",
];

export default function DeleteAccountPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden border-b border-white/10 bg-background">
          <div className="mesh-overlay" aria-hidden />
          <div
            className="pointer-events-none absolute inset-0 bg-hero-glow bg-cover bg-top bg-no-repeat"
            aria-hidden
          />
          <div className="relative mx-auto max-w-content px-gutter pb-12 pt-8 md:pb-16">
            <Link
              href="/"
              className="text-sm font-medium text-white/50 transition hover:text-white"
            >
              ← Back to home
            </Link>
            <div className="mx-auto mt-10 max-w-3xl text-center">
              <SectionHeader
                label="OCCUDULE"
                title="Delete your account"
                description="Outvblue Technology Inc. lets you delete your Occudule account and the personal data stored with it."
                titleId="delete-account-heading"
              />
            </div>
          </div>
        </section>

        <section className="section-dark py-section" aria-labelledby="delete-account-heading">
          <div className="mesh-overlay opacity-40" aria-hidden />
          <div className="relative mx-auto flex max-w-3xl flex-col gap-6 px-gutter">
            <article className="glass-card p-6 md:p-10">
              <h2 className="text-xl font-semibold text-white">Delete it in the app</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-base leading-relaxed text-white/75">
                {steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                If you own a family group, deleting your account also ends that group for the other
                members.
              </p>
            </article>

            <article className="glass-card p-6 md:p-10">
              <h2 className="text-xl font-semibold text-white">If you cannot sign in</h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                Email{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20Occudule%20account`}
                  className="font-semibold text-accent underline decoration-accent/30 underline-offset-2 transition hover:text-white"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                from the email address on the account. Put “Delete my Occudule account” in the
                subject. We delete the account after we confirm the request is from you.
              </p>
            </article>

            <article className="glass-card p-6 md:p-10">
              <h2 className="text-xl font-semibold text-white">What we delete</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-white/75">
                {deleted.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="glass-card p-6 md:p-10">
              <h2 className="text-xl font-semibold text-white">What we keep</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-white/75">
                {kept.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                To stop future charges, cancel the subscription in Google Play or the App Store.
                More detail is in the{" "}
                <Link href="/privacy" className="font-semibold text-accent underline decoration-accent/30 underline-offset-2 hover:text-white">
                  Privacy Policy
                </Link>
                .
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
