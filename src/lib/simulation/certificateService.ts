import { jsPDF } from "jspdf";
import QRCode from "qrcode";
import {
  SIMULATION_CERTIFICATE_LAYOUT,
  SIMULATION_CERTIFICATE_PAGE,
  SIMULATION_CERTIFICATE_TEMPLATE_PATH,
} from "@/lib/simulation/certificateLayout";
import type {
  SimulationCertificate,
  SimulationCertificateInput,
} from "@/lib/simulation/types";

export const SIMULATION_CERTIFICATE_STORAGE_KEY = "gdp_simulation_certificates";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function createCertificate(
  input: SimulationCertificateInput,
): SimulationCertificate {
  const issuedAt = new Date().toISOString();
  const id = `CERT-${input.productId}-${Date.now()}`;
  const certificateNumber = `GDP-CERT-${input.productId}-${new Date(issuedAt).getFullYear()}-${String(Date.now()).slice(-6)}`;

  return {
    id,
    certificateNumber,
    ownerName: input.ownerName.trim(),
    ownerEmail: input.ownerEmail.trim(),
    productId: input.productId,
    productName: input.productName,
    issuedAt,
    verificationPath: `/verify/${id}`,
    status: "valid",
  };
}

export function getCertificates(
  storage: StorageLike | null | undefined,
): SimulationCertificate[] {
  if (!storage) {
    return [];
  }

  try {
    const rawValue = storage.getItem(SIMULATION_CERTIFICATE_STORAGE_KEY);
    if (!rawValue) {
      return [];
    }

    const parsed = JSON.parse(rawValue);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isSimulationCertificate);
  } catch {
    return [];
  }
}

export function saveCertificate(
  storage: StorageLike | null | undefined,
  certificate: SimulationCertificate,
): SimulationCertificate[] {
  const nextCertificates = [
    certificate,
    ...getCertificates(storage).filter((item) => item.id !== certificate.id),
  ];

  if (storage) {
    storage.setItem(
      SIMULATION_CERTIFICATE_STORAGE_KEY,
      JSON.stringify(nextCertificates),
    );
  }

  return nextCertificates;
}

export function getCertificateById(
  storage: StorageLike | null | undefined,
  id: string,
): SimulationCertificate | null {
  return getCertificates(storage).find((certificate) => certificate.id === id) ?? null;
}

export async function generateCertificatePdf(
  certificate: SimulationCertificate,
  origin: string,
): Promise<jsPDF> {
  const templateDataUrl = await loadTemplateDataUrl(origin);
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });
  const verificationUrl = `${origin}${certificate.verificationPath}`;
  const qrDataUrl = await QRCode.toDataURL(verificationUrl, {
    margin: 1,
    width: 220,
  });

  doc.addImage(
    templateDataUrl,
    "PNG",
    0,
    0,
    SIMULATION_CERTIFICATE_PAGE.widthMm,
    SIMULATION_CERTIFICATE_PAGE.heightMm,
  );

  doc.setFont("times", "normal");
  doc.setTextColor(214, 176, 83);
  writeTemplateField(
    doc,
    certificate.ownerName.toUpperCase(),
    SIMULATION_CERTIFICATE_LAYOUT.ownerName,
  );
  writeTemplateField(
    doc,
    certificate.productName,
    SIMULATION_CERTIFICATE_LAYOUT.productName,
  );
  writeTemplateField(
    doc,
    certificate.certificateNumber,
    SIMULATION_CERTIFICATE_LAYOUT.certificateNumber,
  );
  writeTemplateField(
    doc,
    new Date(certificate.issuedAt).toLocaleDateString(),
    SIMULATION_CERTIFICATE_LAYOUT.issueDate,
  );

  doc.setTextColor(125, 96, 54);
  doc.addImage(
    qrDataUrl,
    "PNG",
    SIMULATION_CERTIFICATE_LAYOUT.qrCode.x,
    SIMULATION_CERTIFICATE_LAYOUT.qrCode.y,
    SIMULATION_CERTIFICATE_LAYOUT.qrCode.size,
    SIMULATION_CERTIFICATE_LAYOUT.qrCode.size,
  );

  return doc;
}

export async function downloadCertificatePdf(
  certificate: SimulationCertificate,
  origin: string,
): Promise<void> {
  const doc = await generateCertificatePdf(certificate, origin);
  const blob = doc.output("blob");
  const downloadUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = downloadUrl;
  anchor.download = `${certificate.certificateNumber}.pdf`;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  window.setTimeout(() => {
    URL.revokeObjectURL(downloadUrl);
  }, 0);
}

function isSimulationCertificate(value: unknown): value is SimulationCertificate {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as SimulationCertificate;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.certificateNumber === "string" &&
    typeof candidate.ownerName === "string" &&
    typeof candidate.ownerEmail === "string" &&
    typeof candidate.productId === "string" &&
    typeof candidate.productName === "string" &&
    typeof candidate.issuedAt === "string" &&
    typeof candidate.verificationPath === "string" &&
    candidate.status === "valid"
  );
}

async function loadTemplateDataUrl(origin: string): Promise<string> {
  const response = await fetch(`${origin}${SIMULATION_CERTIFICATE_TEMPLATE_PATH}`);

  if (!response.ok) {
    throw new Error("Unable to load certificate template.");
  }

  const blob = await response.blob();
  return await readBlobAsDataUrl(blob);
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
        return;
      }

      reject(new Error("Unable to read certificate template."));
    };

    reader.onerror = () => {
      reject(new Error("Unable to read certificate template."));
    };

    reader.readAsDataURL(blob);
  });
}

function writeTemplateField(
  doc: jsPDF,
  value: string,
  options: {
    x: number;
    y: number;
    maxWidth: number;
    maxFontSize: number;
    minFontSize: number;
  },
): void {
  let fontSize = options.maxFontSize;

  doc.setFontSize(fontSize);
  while (fontSize > options.minFontSize && doc.getTextWidth(value) > options.maxWidth) {
    fontSize -= 0.5;
    doc.setFontSize(fontSize);
  }

  doc.text(value, options.x, options.y);
}