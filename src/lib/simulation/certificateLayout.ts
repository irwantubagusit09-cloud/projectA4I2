export const SIMULATION_CERTIFICATE_TEMPLATE_PATH = "/asset%20foto/ChatGPT%20Image%205%20Mei%202026,%2013.14.42.png";

export const SIMULATION_CERTIFICATE_LAYOUT = {
  ownerName: {
    x: 91,
    y: 157.8,
    maxWidth: 69,
    maxFontSize: 9,
    minFontSize: 8,
  },
  productName: {
    x: 90,
    y: 170.9,
    maxWidth: 70,
    maxFontSize: 5.8,
    minFontSize: 5.1,
  },
  certificateNumber: {
    x: 97,
    y: 184.8,
    maxWidth: 63,
    maxFontSize: 6.2,
    minFontSize: 5.5,
  },
  issueDate: {
    x: 91,
    y: 199.1,
    maxWidth: 69,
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