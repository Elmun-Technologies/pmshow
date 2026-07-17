import type { ClickRequest } from "./click";

/** Click form-urlencoded yoki JSON so'rovini o'qish. */
export async function parseClickRequest(req: Request): Promise<ClickRequest> {
  const ct = req.headers.get("content-type") ?? "";
  let obj: Record<string, string> = {};
  if (ct.includes("application/json")) {
    obj = (await req.json()) as Record<string, string>;
  } else {
    const form = await req.formData();
    for (const [k, v] of form.entries()) obj[k] = String(v);
  }
  return obj as unknown as ClickRequest;
}
