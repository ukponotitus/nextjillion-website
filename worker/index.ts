/* Saves website enquiries, and serves the private lead tracker at /leads. */
import { EmailMessage } from "cloudflare:email";
import { ENQUIRY_LIMITS, LEAD_STATUSES } from "../src/enquiry";

const FROM = "website@nextjillion.com";

const reply = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const visitor = (request: Request) => request.headers.get("CF-Connecting-IP") ?? "local";

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  if (!request.headers.get("Content-Type")?.startsWith("application/json")) return null;
  const text = await request.text();
  if (text.length > 12000) return null;
  try {
    const value = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

/* Short, easy to read out on the phone: no 0/O or 1/I. */
function newRef() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `NJ-${[...bytes].map((b) => letters[b % 32]).join("")}`;
}

async function notify(env: Env, ref: string, body: string) {
  if (!env.NOTIFY_TO) return;
  const encoded = btoa(String.fromCharCode(...new TextEncoder().encode(body)));
  const raw = [
    `From: Nextjillion website <${FROM}>`,
    `To: <${env.NOTIFY_TO}>`,
    `Subject: New website enquiry ${ref}`,
    `Message-ID: <${ref}@nextjillion.com>`,
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: base64",
    "",
    encoded.replace(/.{76}/g, "$&\r\n"),
  ].join("\r\n");
  await env.MAIL.send(new EmailMessage(FROM, env.NOTIFY_TO, raw));
}

async function saveEnquiry(request: Request, env: Env, ctx: Context) {
  if (request.headers.get("Origin") !== new URL(request.url).origin)
    return reply({ error: "Please send this from our website." }, 403);
  if (!(await env.FORM_LIMIT.limit({ key: visitor(request) })).success)
    return reply({ error: "Too many messages. Please wait a minute and try again." }, 429);
  const data = await readJson(request);
  if (!data) return reply({ error: "We could not read that message." }, 400);
  // People never see this field, so only an automatic form filler completes it.
  if (data.website) return reply({ ref: newRef() }, 201);

  const field = (key: keyof typeof ENQUIRY_LIMITS) =>
    typeof data[key] === "string" ? (data[key] as string).trim() : "";
  const values = {
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    organisation: field("organisation"),
    type: field("type"),
    message: field("message"),
  };
  const tooLong = Object.entries(values).some(
    ([key, value]) => value.length > ENQUIRY_LIMITS[key as keyof typeof ENQUIRY_LIMITS],
  );
  if (
    tooLong ||
    !values.name ||
    !values.type ||
    !values.message ||
    (!values.email && !values.phone) ||
    (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) ||
    (values.phone && !/^\+?[\d\s()-]{7,}$/.test(values.phone))
  )
    return reply({ error: "Please check your details and try again." }, 400);

  const ref = newRef();
  const now = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO leads (ref, created, updated, name, email, phone, organisation, type, message)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(ref, now, now, ...Object.values(values))
    .run();
  const summary = [
    `Name: ${values.name}`,
    `Phone: ${values.phone || "not given"}`,
    `Email: ${values.email || "not given"}`,
    `Organisation: ${values.organisation || "not given"}`,
    `Needs: ${values.type}`,
    "",
    values.message,
    "",
    "Open the lead tracker: https://nextjillion.com/leads",
  ].join("\n");
  // The enquiry is already saved, so a failed email must not fail the form.
  ctx.waitUntil(
    notify(env, ref, summary).catch((e) => console.error("Notification failed", ref, String(e))),
  );
  return reply({ ref }, 201);
}

async function allowed(request: Request, env: Env) {
  const digest = (value: string) =>
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  const given = request.headers.get("Authorization")?.replace(/^Bearer /, "") ?? "";
  const [a, b] = await Promise.all([digest(given), digest(env.LEADS_KEY!)]);
  const x = new Uint8Array(a);
  const y = new Uint8Array(b);
  let difference = 0;
  for (let i = 0; i < x.length; i++) difference |= x[i] ^ y[i];
  return difference === 0;
}

async function leads(request: Request, env: Env, id: string | undefined) {
  if (!env.LEADS_KEY) return reply({ error: "The lead tracker has no password yet." }, 503);
  if (!(await env.LEADS_LIMIT.limit({ key: visitor(request) })).success)
    return reply({ error: "Too many requests. Please wait a minute." }, 429);
  if (!(await allowed(request, env))) return reply({ error: "That password is not right." }, 401);

  if (!id && request.method === "GET") {
    const { results } = await env.DB.prepare("SELECT * FROM leads ORDER BY id DESC").all();
    return reply({ leads: results });
  }
  if (id && request.method === "PATCH") {
    const data = await readJson(request);
    const { status, notes } = data ?? {};
    if (
      !LEAD_STATUSES.includes(status as (typeof LEAD_STATUSES)[number]) ||
      typeof notes !== "string" ||
      notes.length > 4000
    )
      return reply({ error: "That change could not be saved." }, 400);
    const { meta } = await env.DB.prepare(
      "UPDATE leads SET status = ?, notes = ?, updated = ? WHERE id = ?",
    )
      .bind(status, notes, new Date().toISOString(), id)
      .run();
    return meta.changes ? reply({ ok: true }) : reply({ error: "Enquiry not found." }, 404);
  }
  if (id && request.method === "DELETE") {
    const { meta } = await env.DB.prepare("DELETE FROM leads WHERE id = ?").bind(id).run();
    return meta.changes ? reply({ ok: true }) : reply({ error: "Enquiry not found." }, 404);
  }
  return reply({ error: "Not allowed." }, 405);
}

export default {
  async fetch(request: Request, env: Env, ctx: Context) {
    const url = new URL(request.url);
    const { pathname } = url;
    // One address for every page, so Google does not see the site twice.
    if (
      url.hostname === "www.nextjillion.com" ||
      (url.hostname === "nextjillion.com" && url.protocol === "http:")
    ) {
      url.hostname = "nextjillion.com";
      url.protocol = "https:";
      return Response.redirect(url.href, 301);
    }
    try {
      if (pathname === "/api/enquiries")
        return request.method === "POST"
          ? await saveEnquiry(request, env, ctx)
          : reply({ error: "Not allowed." }, 405);
      const match = pathname.match(/^\/api\/leads(?:\/(\d+))?$/);
      if (match) return await leads(request, env, match[1]);
      if (pathname.startsWith("/api/")) return reply({ error: "Not found." }, 404);
    } catch (e) {
      console.error("Request failed", pathname, String(e));
      return reply({ error: "Something went wrong on our side." }, 500);
    }
    return env.ASSETS.fetch(request);
  },

  /* Once a day: remove enquiries that did not become customers, 12 months after
     the last change. The privacy policy promises this. */
  async scheduled(_event: unknown, env: Env) {
    const limit = new Date();
    limit.setFullYear(limit.getFullYear() - 1);
    await env.DB.prepare("DELETE FROM leads WHERE status != 'Won' AND updated < ?")
      .bind(limit.toISOString())
      .run();
  },
};
