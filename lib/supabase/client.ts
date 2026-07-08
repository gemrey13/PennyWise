import { createClient } from "@supabase/supabase-js";

/**
 * Minimal interface for the Clerk session object.
 * Matches what `useSession()` returns from @clerk/nextjs.
 */
interface ClerkSession {
  getToken: () => Promise<string | null>;
}

/**
 * Creates a Supabase client for use in client components.
 * Requires the Clerk session object (from `useSession()`) to pass the
 * session token for RLS-enforced queries.
 *
 * @example
 * ```tsx
 * const { session } = useSession();
 * const client = createBrowserSupabaseClient(session);
 * const { data } = await client.from('transactions').select();
 * ```
 */
export function createBrowserSupabaseClient(
  session: ClerkSession | null | undefined
) {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      async accessToken() {
        return session?.getToken() ?? null;
      },
    }
  );
}
