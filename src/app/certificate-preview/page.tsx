import { Suspense } from "react";
import { CertificatePreviewClient } from "@/app/certificate-preview/certificate-preview-client";

export default function CertificatePreviewPage() {
  return (
    <Suspense fallback={null}>
      <CertificatePreviewClient />
    </Suspense>
  );
}