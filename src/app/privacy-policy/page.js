import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy | India Township",
  description:
    "How India Township collects, uses and protects your information on the India Township website and mobile app.",
};

const SUPPORT_EMAIL = "contact@indiantownship.com";
const LAST_UPDATED = "22 December 2026";

const SECTIONS = [
  {
    title: "1. Information we collect",
    body: (
      <>
        <ul>
          <li>
            <strong>Account information:</strong> your name, email address and mobile number, given when you register. We use your
            email to send one-time passwords (OTP) for login.
          </li>
          <li>
            <strong>Property listings:</strong> details and photos you submit when you post a property, such as price, location, area
            and description.
          </li>
          <li>
            <strong>Enquiries and messages:</strong> your name, phone number and message when you send an enquiry about a property or
            contact us.
          </li>
          <li>
            <strong>Saved properties:</strong> the listings you add to your favourites.
          </li>
        </ul>
        <p>
          We do not collect your precise location, contacts, call logs or financial information. The India Township mobile app does not
          include advertising or third-party analytics SDKs.
        </p>
      </>
    ),
  },
  {
    title: "2. How we use your information",
    body: (
      <ul>
        <li>To create and manage your account and let you log in securely</li>
        <li>To publish and manage the property listings you submit</li>
        <li>To pass your enquiry to the relevant owner, builder or our team so they can contact you</li>
        <li>To respond to your questions and provide support</li>
        <li>To keep the service safe and prevent fraud or misuse</li>
      </ul>
    ),
  },
  {
    title: "3. Sharing",
    body: (
      <p>
        We do not sell your personal information. When you send an enquiry, your name, phone number and message are shared with the
        owner, builder or agent of that property. Listings you post are publicly visible. We may disclose information when required by
        law.
      </p>
    ),
  },
  {
    title: "4. Storage and security",
    body: (
      <p>
        All data is sent over encrypted HTTPS connections. In the mobile app, your login token is stored in your device&apos;s secure
        storage. We keep your information for as long as your account is active, or as long as needed for the purposes above.
      </p>
    ),
  },
  {
    title: "5. Your choices and account deletion",
    body: (
      <p>
        You can view your listings, enquiries and saved properties in your profile. You can ask us to delete your account and its data
        at any time. See <Link href="/delete-account">Delete your account</Link> for the steps.
      </p>
    ),
  },
  {
    title: "6. Children",
    body: <p>India Township is meant for users aged 18 and over. We do not knowingly collect data from children.</p>,
  },
  {
    title: "7. Changes to this policy",
    body: <p>We may update this policy from time to time. The latest version will always be posted on this page.</p>,
  },
  {
    title: "8. Contact us",
    body: (
      <p>
        India Township
        <br />
        Email: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] font-sans">
      <Navbar />

      <section className="bg-[#0a1629] py-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Privacy Policy</h1>
          <p className="text-slate-300 text-sm md:text-base">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 md:px-8 -mt-10 pb-20">
        <article className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-10 text-slate-600 text-sm md:text-base leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_p]:mt-3 [&_a]:text-[#d9982b] [&_a]:font-semibold [&_a:hover]:underline [&_strong]:text-slate-800">
          <p className="!mt-0">
            This policy explains how India Township (&quot;we&quot;, &quot;us&quot;) collects, uses and protects your information when
            you use the India Township website indiatownship.com and the India Township mobile app (together, the &quot;Service&quot;).
          </p>

          {SECTIONS.map((s) => (
            <section key={s.title} className="mt-8">
              <h2 className="text-lg md:text-xl font-bold text-[#0a1629] mb-3">{s.title}</h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>

      <Footer />
    </main>
  );
}
