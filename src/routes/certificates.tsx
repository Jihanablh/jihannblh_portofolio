import { createFileRoute } from "@tanstack/react-router";
import { CertificatesPage } from "@/components/Portfolio";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/certificates")({
  head: () =>
    pageHead(
      "certificates",
      "Certificates — Jihan Nabilah Rahman",
      "Sertifikat Jihan Nabilah Rahman di bidang data analysis, business intelligence, data science, dan systems analysis.",
    ),
  component: CertificatesPage,
});
