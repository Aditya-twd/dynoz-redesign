import PartnersClient from "./PartnersClient";

export const metadata = {
  title: "Partners",
  description:
    "Dynoz AI's partner ecosystem: leading cloud providers, AI and voice technology partners, and global startup programs building the future of hospitality AI together.",
  alternates: { canonical: "/partners" },
};

export default function PartnersPage() {
  return <PartnersClient />;
}
