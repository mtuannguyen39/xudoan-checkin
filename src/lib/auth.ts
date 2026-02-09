import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

export async function verifyLeader() {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string): string | undefined {
          const cookie = cookieStore.get(name) as
            | { value?: string }
            | undefined;
          return cookie?.value;
        },
      },
    },
  );

  const { data } = await supabase.auth.getUser();

  if (!data.user) {
    throw new Error("Unauthorized");
  }

  if (data.user.user_metadata.role !== "leader") {
    throw new Error("Forbidden");
  }
  return data.user;
}
