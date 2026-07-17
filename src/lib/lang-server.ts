import { cookies } from "next/headers";
import { normalizeLang, type Lang } from "./i18n";

/** Server komponentlarda joriy tilni cookie'dan o'qish. */
export async function getLang(): Promise<Lang> {
  const store = await cookies();
  return normalizeLang(store.get("lang")?.value);
}
