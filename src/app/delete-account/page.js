import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Delete Your Account | India Township",
  description: "How to request deletion of your India Township account and the data linked to it.",
};

const SUPPORT_EMAIL = "contact@indiantownship.com";
const MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Delete my account")}&body=${encodeURIComponent(
  "Please delete my India Township account.\n\nRegistered email:\nRegistered mobile number:\n"
)}`;

const STEPS = [
  <>
    Send an email to <a href={MAILTO}>{SUPPORT_EMAIL}</a> <strong>from the email address registered with your account</strong>.
  </>,
  <>
    Use the subject <strong>&quot;Delete my account&quot;</strong> and mention your registered mobile number.
  </>,
  <>We may reply to confirm that the request came from you.</>,
  <>
    We delete your account and data within <strong>30 days</strong> and email you once it is done.
  </>,
];

export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] font-sans">
      <Navbar />

      <section className="bg-[#0a1629] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Delete Your Account</h1>
          <p className="text-slate-300 text-sm md:text-base">
            For the India Township app and website indiatownship.com
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 md:px-8 -mt-10 pb-20">
        <article className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-10 text-slate-600 text-sm md:text-base leading-relaxed [&_a]:text-[#d9982b] [&_a]:font-semibold [&_a:hover]:underline [&_strong]:text-slate-800">
          <p>
            You can ask India Township to delete your account and the personal data linked to it at any time. This applies to accounts
            created in the India Township mobile app and on indiatownship.com, which share the same account.
          </p>

          <h2 className="text-lg md:text-xl font-bold text-[#0a1629] mt-8 mb-4">How to request deletion</h2>
          <ol className="space-y-3">
            {STEPS.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-amber-50 text-[#d9982b] font-bold text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>

          <a
            href={MAILTO}
            className="!no-underline mt-6 inline-flex items-center justify-center rounded-xl bg-[#d9982b] hover:bg-[#c4871f] !text-white font-semibold px-6 py-3 transition-colors"
          >
            Email a deletion request
          </a>

          <h2 className="text-lg md:text-xl font-bold text-[#0a1629] mt-10 mb-3">What we delete</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Your account: name, email address and mobile number</li>
            <li>Property listings you posted, with their photos and details</li>
            <li>Your saved (favourite) properties</li>
            <li>Enquiries and messages you sent through India Township</li>
          </ul>

          <h2 className="text-lg md:text-xl font-bold text-[#0a1629] mt-10 mb-3">What we may keep</h2>
          <p>
            We may keep limited records for up to <strong>90 days</strong> after deletion where needed to prevent fraud or resolve
            disputes, and longer only where the law requires it. These records are deleted once they are no longer needed. Enquiries you
            already sent to a property owner or builder may remain with them.
          </p>

          <p className="mt-8 text-xs text-slate-500">
            See our <Link href="/privacy-policy">Privacy Policy</Link> for more on how we handle your data.
          </p>
        </article>
      </div>

      <Footer />
    </main>
  );
}
