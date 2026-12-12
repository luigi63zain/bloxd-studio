import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

/* Only public identity and creations are returned; private posts load as the reader. */
export const loadMemberProfile = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data }) => {
    const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
    const client = createClient<Database>(process.env['SUPABASE_URL']!, key, {
      auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      } },
    });
    const { data: profile, error } = await client.from("profiles").select("user_id,username,created_at").eq("user_id", data.id).maybeSingle();
    if (error) throw new Error("Profile unavailable");
    if (!profile) return null;
    const [followers, following, creations, looks, rank] = await Promise.all([
      client.from("follows").select("follower,profiles!follows_follower_fkey(username)").eq("following", data.id).limit(100),
      client.from("follows").select("following,profiles!follows_following_fkey(username)").eq("follower", data.id).limit(100),
      client.from("forge_posts").select("id,title,kind,author_rank").eq("user_id", data.id).order("created_at", { ascending: false }).limit(30),
      client.rpc("public_looks", { _ids: [data.id] }),
      client.rpc("rank_of", { _u: data.id }),
    ]);
    if (followers.error || following.error || creations.error || looks.error || rank.error) throw new Error("Profile details unavailable");
    return { profile, followers: followers.data ?? [], following: following.data ?? [], creations: creations.data ?? [], look: looks.data?.[0] ?? null, rank: rank.data ?? "" };
  });
