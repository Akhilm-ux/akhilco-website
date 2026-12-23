export async function onRequestPost({ request, env }) {
  const headers = { "content-type": "application/json; charset=utf-8" };
  const reply = (status, body) => new Response(JSON.stringify(body), { status, headers });
  const clean = (v, max = 3000) => String(v || "").trim().slice(0, max);

  let data;
  try { data = await request.json(); } catch {
    return reply(400, { error: "Please submit a valid enquiry." });
  }

  const name = clean(data.name, 100);
  const email = clean(data.email, 160);
  const message = clean(data.message, 3000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 20) {
    return reply(400, { error: "Please check your name, email and project description." });
  }
  if (clean(data.consent, 10) !== "yes") {
    return reply(400, { error: "Please confirm the enquiry consent checkbox." });
  }

  if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
    return reply(503, { error: "Enquiry storage is not configured yet. Please email hello@akhilco.in directly." });
  }

  const details = [
    message,
    data.country ? `Country: ${clean(data.country, 80)}` : "",
    data.budget ? `Budget: ${clean(data.budget, 80)}` : "",
    data.launch ? `Desired launch: ${clean(data.launch, 80)}` : ""
  ].filter(Boolean).join("\n\n");

  const row = {
    name,
    email,
    phone: clean(data.phone, 40) || null,
    business_name: clean(data.business, 120) || null,
    business_type: clean(data.business, 120) || null,
    website_type: clean(data.websiteType, 80) || null,
    package: clean(data.package, 80) || null,
    project_details: details,
    status: "New"
  };

  const baseUrl = env.SUPABASE_URL.replace(/\/+$/, "");
  const stored = await fetch(`${baseUrl}/rest/v1/enquiries`, {
    method: "POST",
    headers: {
      "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify(row)
  });

  if (!stored.ok) {
    const rawError = await stored.text();
    let diagnostic = {};
    try { diagnostic = JSON.parse(rawError); } catch { diagnostic = { message: rawError.slice(0, 240) }; }
    console.error("Supabase enquiry insert failed", stored.status, diagnostic);
    // Temporary diagnostic: expose only Supabase's HTTP status and error code/message, never credentials.
    return reply(502, {
      error: "We couldn't save your enquiry just now.",
      diagnostic: {
        supabaseStatus: stored.status,
        code: clean(diagnostic.code, 40) || null,
        message: clean(diagnostic.message, 240) || "No error message returned"
      }
    });
  }

  if (env.RESEND_API_KEY && env.CONTACT_EMAIL && env.FROM_EMAIL) {
    const fields = {
      Name: name, Business: row.business_name || "Not provided", Email: email,
      Phone: row.phone || "Not provided", "Website type": row.website_type || "Not provided",
      Package: row.package || "Not provided", "Project details": details
    };
    try {
      const mailed = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: env.FROM_EMAIL,
          to: [env.CONTACT_EMAIL],
          reply_to: email,
          subject: `New Akhil & Co. project enquiry — ${name}`,
          text: Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n\n")
        })
      });
      if (!mailed.ok) console.error("Enquiry saved, but Resend notification failed", mailed.status);
    } catch (error) {
      console.error("Enquiry saved, but Resend notification failed", error);
    }
  }

  return reply(200, { ok: true });
}
