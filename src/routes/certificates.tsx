import { createFileRoute } from "@tanstack/react-router";
import { CertificatesPage } from "@/components/Portfolio";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/certificates")({
  head: () =>
    pageHead(
      "certificates",
      "Certificates — Jihan Nabilah Rahman",
      "Jihan Nabilah Rahman's certificates in data analysis, business intelligence, data science, and systems analysis.",
    ),
  component: CertificatesPage,
});
