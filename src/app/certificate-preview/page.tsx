import { Suspense } from "react";
import { CertificatePreviewClient } from "@/app/certificate-preview/certificate-preview-client";
import { SOFT_LAUNCH_MODE } from "@/config/soft-launch";
import { PrivateBetaAccess } from "@/components/private-beta-access";

export default function CertificatePreviewPage() {
  if (SOFT_LAUNCH_MODE) {
    return <PrivateBetaAccess moduleName="Certificate Preview" />;
  }
  return (
    <Suspense fallback={null}>
      <CertificatePreviewClient />
    </Suspense>
  );
}