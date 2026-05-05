export const SIMULATION_CERTIFICATE_TEMPLATE_PATH = "/asset%20foto/ChatGPT%20Image%205%20Mei%202026,%2013.14.42.png";

export const SIMULATION_CERTIFICATE_LAYOUT = {
  ownerName: {
    x: 92,
    y: 157.8,
    maxWidth: 68,
    maxFontSize: 9,
    minFontSize: 8,
  },
  productName: {
    x: 94,
    y: 171.2,
    maxWidth: 66,
    maxFontSize: 6.2,
    minFontSize: 5.4,
  },
  certificateNumber: {
    x: 100,
    y: 185.2,
    maxWidth: 60,
    maxFontSize: 6.7,
    minFontSize: 5.9,
  },
  issueDate: {
    x: 92,
    y: 199.6,
    maxWidth: 68,
    maxFontSize: 8.2,
    minFontSize: 7.2,
  },
  qrCode: {
    x: 149,
    y: 224.5,
    size: 27.5,
  },
} as const;

export const SIMULATION_CERTIFICATE_PAGE = {
  widthMm: 210,
  heightMm: 297,
} as const;