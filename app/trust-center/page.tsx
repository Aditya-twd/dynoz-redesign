import TrustCenterClient from "./TrustCenterClient";

export const metadata = {
  title: "Trust Center",
  description:
    "Security, compliance, and data practices behind Dynoz AI's voice platform, including controls, compliance roadmap, subprocessors, and resources.",
  alternates: { canonical: "/trust-center" },
};

export default function TrustCenterPage() {
  return <TrustCenterClient />;
}
