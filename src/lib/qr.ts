import QRCode from "qrcode";

/** Bilet kodidan QR-kod (data URL) yaratish. */
export async function qrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    margin: 1,
    width: 360,
    errorCorrectionLevel: "M",
    color: { dark: "#0a0a0f", light: "#ffffff" },
  });
}
