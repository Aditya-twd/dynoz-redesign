import CareersClient from "./CareersClient";

export const metadata = {
  title: "Careers",
  description:
    "Join Dynoz and help reinvent hospitality and travel through AI powered agents that deliver instant, consistent, and delightful guest experiences.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return <CareersClient />;
}
