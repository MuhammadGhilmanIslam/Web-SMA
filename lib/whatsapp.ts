/**
 * WhatsApp integration via Fonnte API (https://fonnte.com)
 * Set FONNTE_TOKEN in .env to enable.
 */

export async function sendWhatsApp(phone: string, message: string) {
  const token = process.env.FONNTE_TOKEN;
  if (!token) {
    console.warn("[WhatsApp] FONNTE_TOKEN not set, skipping.");
    return { status: false, reason: "FONNTE_TOKEN not configured" };
  }

  try {
    const response = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ target: phone, message }),
    });
    return response.json();
  } catch (error) {
    console.error("[WhatsApp] Send error:", error);
    return { status: false, reason: "Network error" };
  }
}

// Send WhatsApp to multiple recipients
export async function sendBulkWhatsApp(
  recipients: { phone: string; message: string }[]
) {
  const results = [];
  for (const r of recipients) {
    const res = await sendWhatsApp(r.phone, r.message);
    results.push({ phone: r.phone, ...res });
    // Small delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  return results;
}
