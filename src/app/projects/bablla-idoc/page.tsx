import { Metadata } from "next";
import BabllaIdocClient from "./bablla-client";

export const metadata: Metadata = {
  title: "PT Bablla | Integrated Digital Operations Center (IDOC) Showcase",
  description: "Explore the PT Bablla IDOC capability showcase, demonstrating digital transformation, real-time operational monitoring, and robust governance readiness within the GDP ecosystem.",
  keywords: ["PT Bablla", "Operational Monitoring", "Digital Transformation", "Operational Governance", "Enterprise Readiness", "GDP Ecosystem"],
  openGraph: {
    title: "PT Bablla | Integrated Digital Operations Center (IDOC) Showcase",
    description: "Explore the PT Bablla IDOC capability showcase, demonstrating digital transformation, real-time operational monitoring, and robust governance readiness within the GDP ecosystem.",
    type: "website",
    url: "https://gdppearl.com/projects/bablla-idoc",
    images: [
      {
        url: "/asset%20foto/Screenshot%202026-06-01%20193748uu.png",
        width: 1200,
        height: 630,
        alt: "PT Bablla IDOC Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Bablla | Integrated Digital Operations Center (IDOC) Showcase",
    description: "Explore the PT Bablla IDOC capability showcase, demonstrating digital transformation, real-time operational monitoring, and robust governance readiness within the GDP ecosystem.",
    images: ["/asset%20foto/Screenshot%202026-06-01%20193748uu.png"],
  },
};

export default function BabllaIdocPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://gdppearl.com/projects/bablla-idoc/#webpage",
        "url": "https://gdppearl.com/projects/bablla-idoc",
        "name": "PT Bablla IDOC Capability Showcase",
        "description": "Explore the PT Bablla IDOC capability showcase, demonstrating digital transformation, real-time operational monitoring, and robust governance readiness within the GDP ecosystem."
      },
      {
        "@type": "CreativeWork",
        "@id": "https://gdppearl.com/projects/bablla-idoc/#creativework",
        "name": "PT Bablla Integrated Digital Operations Center (IDOC)",
        "about": "Digital Transformation and Operational Governance Showcase"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://gdppearl.com/projects/bablla-idoc/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://gdppearl.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Projects",
            "item": "https://gdppearl.com/projects"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Bablla IDOC",
            "item": "https://gdppearl.com/projects/bablla-idoc"
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BabllaIdocClient />
    </>
  );
}
