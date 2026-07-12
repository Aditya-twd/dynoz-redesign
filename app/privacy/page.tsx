import PrivacyClient from "./PrivacyClient";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Dynoz protects customer and partner data with secure, transparent, and privacy-first AI systems for hospitality and travel businesses.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyClient />;
}
