import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

export async function middleware(req: NextRequest) {
  if (!req.nextUrl.pathname.startsWith("/leader")) {
    return NextResponse.next();
  }

  const res = NextResponse.next();

  const supabase = createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => {
          return req.cookies
            .getAll()
            .map((c) => ({ name: c.name, value: c.value }));
        },
        setAll: (cookies) => {
          cookies.forEach((c) => {
            // `res` is a NextResponse which supports setting cookies in middleware
            res.cookies.set(c.name, c.value, c.options);
          });
        },
      },
    },
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session || session.user.user_metadata.role !== "leader") {
    return NextResponse.redirect(new URL("/leader/login", req.url));
  }

  return res;
}

export const config = {
  matcher: ["/leader/:path*"],
};
