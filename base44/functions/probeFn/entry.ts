import { createClientFromRequest } from "npm:@base44/sdk";
export default async function (req) {
  let who = null;
  try { const b = createClientFromRequest(req); const u = await b.auth.me(); who = u?.email ?? null; } catch (_) {}
  return Response.json({ marker: "REPO-V3", who });
}
