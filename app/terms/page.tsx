import TermsClient from "./TermsClient";

export const metadata = {
  title: "Terms of Use",
  description:
    "Review the Terms of Use governing your access to and use of Dynoz's AI-powered hospitality operations platform, website, and related services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <TermsClient />;
}
