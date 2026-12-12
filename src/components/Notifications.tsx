import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { notificationOptions, notificationText } from "@/lib/notifications";
import { UserName } from "@/components/UserName";

export function NotificationBell() {
  const { user } = useAuth();
  const client = useQueryClient();
  const { data } = useQuery(notificationOptions(user?.id));
  useEffect(() => {
    if (!user) return;
    const channel = supabase.channel(`activity-${user.id}-${crypto.randomUUID()}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "notifications", filter: `recipient=eq.${user.id}` }, (payload) => {
        toast(`Someone ${notificationText(String(payload.new['kind']))}`, { description: "Open Notifications to see who." });
        void client.invalidateQueries({ queryKey: ["notifications", user.id] });
      }).subscribe(status => {
        if (status === "SUBSCRIBED") void client.invalidateQueries({ queryKey: ["notifications", user.id] });
      });
    return () => { void supabase.removeChannel(channel); };
  }, [user?.id, client]);
  if (!user) return null;
  const unread = data?.filter(n => !n.read_at).length ?? 0;
  return <Link to="/notifications" className="btn-ghost inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs" aria-label={unread ? `Notifications (${unread} unread)` : "Notifications"}>
    <Bell className="size-4" />{unread > 0 && <span className="rounded-full bg-coral px-1.5 text-ink">{unread}</span>}
  </Link>;
}

export function NotificationList() {
  const { user } = useAuth();
  const client = useQueryClient();
  const { data, isPending, error } = useQuery(notificationOptions(user?.id));
  const mark = useMutation({
    mutationFn: async (id: string | null) => {
      if (!user) return;
      let query = supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("recipient", user.id).is("read_at", null);
      if (id) query = query.eq("id", id);
      const { error } = await query;
      if (error) throw error;
    },
    onSuccess: () => { void client.invalidateQueries({ queryKey: ["notifications", user?.id] }); },
    onError: () => toast.error("Couldn't mark notifications as read"),
  });
  if (!user) return <p className="mt-6 text-steel"><Link to="/auth" className="text-bright underline">Sign in</Link> to see your notifications.</p>;
  return <section className="glass mt-6 rounded-2xl p-5">
    <div className="flex justify-between gap-3"><p className="text-sm text-steel">Reactions, comments and new followers</p><button disabled={mark.isPending || !data?.some(n => !n.read_at)} onClick={() => mark.mutate(null)} className="text-xs text-bright disabled:opacity-50">Mark all as read</button></div>
    {isPending && <p className="mt-4">Loading notifications…</p>}
    {error && <p className="mt-4 text-coral">Notifications couldn't load. <button onClick={() => void client.invalidateQueries({ queryKey: ["notifications", user.id] })}>Try again</button></p>}
    {data?.length === 0 && <p className="mt-6 text-sm text-steel">You're all caught up. New activity will appear here.</p>}
    <div className="mt-4 space-y-3">{data?.map(n => <article key={n.id} className={`rounded-xl p-4 ring-1 ring-border ${n.read_at ? 'bg-background/40' : 'bg-bright/10'}`}>
      <UserName name={n.profiles?.username ?? "Member"} userId={n.actor} /> <span className="text-sm">{notificationText(n.kind)}</span>
      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-steel"><time>{new Date(n.created_at).toLocaleString()}</time>
        {n.post_id && <Link to="/posts" search={{ post: n.post_id }} className="text-bright" onClick={() => mark.mutate(n.id)}>View post</Link>}
        {!n.read_at && <button disabled={mark.isPending} onClick={() => mark.mutate(n.id)} className="text-bright">Mark as read</button>}
      </div>
    </article>)}</div>
  </section>;
}
