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
    data.country ? \`Country: \${clean(data.country, 80)}\` : "",
    data.budget ? \`Budget: \${clean(data.budget, 80)}\` : "",
    data.launch ? \`Desired launch: \${clean(data.launch, 80)}\` : ""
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
  const stored = await fetch(\`\${baseUrl}/rest/v1/enquiries\`, {
    method: "POST",
    headers: {
      "apikey": env.SUPABASE_SERVICE_ROLE_KEY,
      "Authorization": \`Bearer \${env.SUPABASE_SERVICE_ROLE_KEY}\`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify(row)
  });

  if (!stored.ok) {
    console.error("Supabase enquiry insert failed", stored.status, await stored.text());
    return reply(502, { error: "We couldn't save your enquiry just now. Please try again or email hello@akhilco.in." });
  }

  if (env.RESEND_API_KEY && env.CONTACT_EMAIL && env.FROM_EMAIL) {
    const escapeHtml = (value) => String(value || "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
    const detailsHtml = escapeHtml(details).replace(/\n/g, "<br>");
    const detailsText = [
      ["Business", row.business_name || "Not provided"],
      ["Email", email],
      ["Phone", row.phone || "Not provided"],
      ["Website type", row.website_type || "Not provided"],
      ["Package", row.package || "Not provided"]
    ];
    const html = \`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:32px 16px;background:#f3f1ec;font-family:Arial,Helvetica,sans-serif;color:#222">
  <div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #e7e2d9">
    <div style="padding:28px 32px;background:#171715;color:#fff">
      <div style="font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#c5a36b">Akhil &amp; Co.</div>
      <h1 style="margin:16px 0 6px;font-size:25px;font-weight:600">New project enquiry</h1>
      <p style="margin:0;color:#c9c5bd;font-size:14px">A new enquiry has been submitted through your website.</p>
    </div>
    <div style="padding:28px 32px">
      <p style="margin:0 0 20px;font-size:15px">You have received a new project enquiry from <strong>\${escapeHtml(name)}</strong>.</p>
      <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">
        \${detailsText.map(([label,value]) => \`<tr><td style="width:130px;padding:12px 10px 12px 0;border-bottom:1px solid #eee;color:#777;vertical-align:top">\${label}</td><td style="padding:12px 0;border-bottom:1px solid #eee;font-weight:600">\${escapeHtml(value)}</td></tr>\`).join("")}
      </table>
      <div style="margin-top:24px;padding:18px;background:#f7f5f0;border-left:3px solid #c5a36b">
        <div style="margin-bottom:10px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#8b795b">Project details</div>
        <div style="font-size:14px;line-height:1.7;color:#333">\${detailsHtml}</div>
      </div>
      <p style="margin:24px 0 0"><a href="mailto:\${encodeURIComponent(email)}" style="display:inline-block;padding:13px 20px;background:#c5a36b;color:#171715;text-decoration:none;font-size:13px;font-weight:bold">Reply to enquiry</a></p>
    </div>
    <div style="padding:18px 32px;border-top:1px solid #eee;color:#888;font-size:11px;letter-spacing:.4px">Akhil &amp; Co. &nbsp;·&nbsp; Website enquiry notification</div>
  </div>
</body></html>\`;
    const textBody = [
      "AKHIL & CO. — NEW PROJECT ENQUIRY",
      "",
      \`Name: \${name}\`,
      ...detailsText.map(([label, value]) => \`\${label}: \${value}\`),
      "",
      "Project details:",
      details
    ].join("\n");

    try {
      const mailed = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Authorization": \`Bearer \${env.RESEND_API_KEY}\`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: \`Akhil & Co. <\${env.FROM_EMAIL}>\`,
          to: [env.CONTACT_EMAIL],
          reply_to: email,
          subject: \`New Akhil & Co. project enquiry — \${name}\`,
          html,
          text: textBody
        })
      });
      if (!mailed.ok) {
        console.error("Enquiry saved, but Resend notification failed", mailed.status, await mailed.text());
      } else {
        console.log("Resend enquiry notification accepted", await mailed.text());
      }
    } catch (error) {
      console.error("Enquiry saved, but Resend notification request threw an error", error);
    }
  } else {
    console.error("Enquiry saved, but email notification is not configured: missing RESEND_API_KEY, CONTACT_EMAIL, or FROM_EMAIL.");
  }

  return reply(200, { ok: true });
}
