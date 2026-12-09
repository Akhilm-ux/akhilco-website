export async function onRequestPost({ request, env }) {
  const headers = { "content-type": "application/json; charset=utf-8" };
  const reply = (status, body) => new Response(JSON.stringify(body), { status, headers });

  if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL || !env.FROM_EMAIL) {
    return reply(503, { error: "Enquiry email is not configured yet. Please email hello@akhilco.in directly." });
  }

  let data;
  try { data = await request.json(); } catch { return reply(400, { error: "Please submit a valid enquiry." }); }

  const clean = (v, max = 3000) => String(v || "").trim().slice(0, max);
  const name = clean(data.name, 100);
  const email = clean(data.email, 160);
  const message = clean(data.message, 3000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) {
    return reply(400, { error: "Please check your name, email and project description." });
  }
  if (clean(data.consent, 10) !== "yes") return reply(400, { error: "Please confirm the enquiry consent checkbox." });

  const fields = {
    Name: name, Business: clean(data.business,120), Email: email, Phone: clean(data.phone,40),
    Country: clean(data.country,80), "Website type": clean(data.websiteType,80),
    Package: clean(data.package,80), Budget: clean(data.budget,80),
    "Desired launch": clean(data.launch,80), Message: message
  };
  const textBody = Object.entries(fields).map(([k,v]) => `${k}: ${v || "Not provided"}`).join("\n\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.FROM_EMAIL,
      to: [env.CONTACT_EMAIL],
      reply_to: email,
      subject: `New Akhil & Co. project enquiry — ${name}`,
      text: textBody
    })
  });
  if (!response.ok) return reply(502, { error: "We couldn't deliver your enquiry just now. Please email hello@akhilco.in directly." });
  return reply(200, { ok: true });
}
