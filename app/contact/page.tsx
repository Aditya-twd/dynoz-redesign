import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us",
  description:
    "Connect with the Dynoz team for product inquiries, demos, or partnerships. We're here to help hospitality and travel businesses automate customer interactions with AI.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactClient />;
}
