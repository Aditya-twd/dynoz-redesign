import DisclaimerClient from "./DisclaimerClient";

export const metadata = {
  title: "Disclaimer",
  description:
    "Read important disclaimers and legal information about using Dynoz's AI-powered hospitality and travel solutions, services, and website.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return <DisclaimerClient />;
}
