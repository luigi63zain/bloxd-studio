import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function notificationText(kind: string) {
  return kind === "reaction" ? "reacted to your post" : kind === "comment" ? "commented on your post" : "followed you";
}
export function notificationOptions(userId: string | undefined) {
  return queryOptions({
    queryKey: ["notifications", userId], enabled: !!userId,
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase.from("notifications")
        .select("id,actor,kind,post_id,created_at,read_at,profiles!notifications_actor_fkey(username)")
        .eq("recipient", userId).order("created_at", { ascending: false }).limit(100);
      if (error) throw error;
      return data ?? [];
    },
  });
}
