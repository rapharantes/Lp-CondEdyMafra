export function getWhatsAppUrl(number?: string) {
  const destination = (number ?? "").replace(/\D/g, "");
  if (!/^55[1-9]\d[2-9]\d{7,8}$/.test(destination)) return;

  return new URL("/" + destination, "https://wa.me");
}
