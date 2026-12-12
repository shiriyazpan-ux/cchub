import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Marks requests under /en so app/global-not-found.tsx can answer an unknown English address
// with the English 404 (there is no layout to inherit the language from on a global 404).
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set("x-site-lang", "en");
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: ["/en", "/en/:path*"] };
