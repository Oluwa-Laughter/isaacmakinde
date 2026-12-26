/** Exercises api/contact.js with the Resend request stubbed out. No email is sent. */
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { GET, POST } from "../api/contact.js";

const good = { name: "Ada Obi", email: "ada@example.com", inquiry: "Engineering role", message: "Hello, are you free to talk?" };
const send = (body, headers = {}) => POST(new Request("https://site.test/api/contact", {
  method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body),
}));
let sent;
beforeEach(() => {
  sent = [];
  process.env.RESEND_API_KEY = "test";
  process.env.RESEND_FROM_EMAIL = "Portfolio <hello@site.test>";
  globalThis.fetch = async (url, init) => { sent.push(JSON.parse(init.body)); return Response.json({ id: "1" }); };
});

test("sends a valid message with the visitor as Reply-To", async () => {
  assert.equal((await send(good)).status, 200);
  assert.equal(sent[0].reply_to, "Ada Obi <ada@example.com>");
  assert.match(sent[0].subject, /Engineering role/);
});
test("accepts every option the form offers", async () => {
  const { readFile } = await import("node:fs/promises");
  const form = await readFile(new URL("../src/components/ContactForm.jsx", import.meta.url), "utf8");
  const options = [...form.match(/const inquiries = \[([\s\S]*?)\]/)[1].matchAll(/"(.+?)"/g)].map((m) => m[1]);
  assert.ok(options.length > 3);
  for (const inquiry of options) assert.equal((await send({ ...good, inquiry })).status, 200, inquiry);
});
test("refuses bad input and other origins, and drops bots silently", async () => {
  assert.equal((await send({ ...good, email: "nope" })).status, 400);
  assert.equal((await send(good, { Origin: "https://evil.test" })).status, 403);
  assert.equal((await send({ ...good, website: "spam" })).status, 200);
  assert.equal(sent.length, 0);
});
test("cannot be used to add email headers", async () => {
  await send({ ...good, name: "Ada\r\nBcc: x@y.z" });
  assert.doesNotMatch(sent[0].reply_to, /[\r\n]/);
});
test("reports when Resend is not configured", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await send(good)).status, 503);
  assert.deepEqual(await GET().json(), { provider: "resend", configured: false });
});
