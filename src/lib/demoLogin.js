// Fixed login code for one demo account, so the Google Play reviewer can sign in
// without access to the inbox. Off unless both values are set in the server's .env:
//   DEMO_LOGIN_EMAIL=...   email of an existing, ordinary (non-admin) user
//   DEMO_LOGIN_OTP=......  six digits
// Remove either one and restart the server to turn it off.

// Returns the fixed code if this user is the demo account, else null.
export function demoOtpFor(user) {
  const demoEmail = String(process.env.DEMO_LOGIN_EMAIL || "").trim().toLowerCase();
  const demoOtp = String(process.env.DEMO_LOGIN_OTP || "").trim();

  if (!demoEmail || !/^\d{6}$/.test(demoOtp)) return null;
  if (String(user.email || "").trim().toLowerCase() !== demoEmail) return null;
  if (String(user.role || "").toUpperCase().includes("ADMIN")) return null; // never for admins
  return demoOtp;
}
