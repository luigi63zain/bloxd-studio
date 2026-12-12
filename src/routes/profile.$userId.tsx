import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { queryOptions, useMutation, useQuery, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Glows, SiteHeader } from "@/components/SiteHeader";
import { UserName } from "@/components/UserName";
import { HubPosts } from "@/components/HubPosts";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { loadMemberProfile } from "@/lib/profiles.functions";

const memberOptions = (id: string) => queryOptions({ queryKey: ["member", id], queryFn: async () => {
  const data = await loadMemberProfile({ data: { id } });
  if (!data) throw notFound();
  return data;
} });
export const Route = createFileRoute("/profile/$userId")({
  staticData: { sitemap: false },
  loader: ({ context, params }) => {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(params.userId)) throw notFound();
    return context.queryClient.ensureQueryData(memberOptions(params.userId));
  },
  head: ({ loaderData }) => ({ meta: [
    { title: `${loaderData?.profile.username ?? 'Member'} — BloxdStudio` }, { name: "description", content: "Follow this BloxdStudio builder and explore their creations." },
    { property: "og:title", content: `${loaderData?.profile.username ?? 'Member'} — BloxdStudio` }, { property: "og:description", content: "Member profile and community creations." },
    { property: "og:type", content: "profile" }, { name: "twitter:card", content: "summary" },
  ] }),
  notFoundComponent: () => <p className="p-8">Member not found. <Link to="/">Back to Hub</Link></p>,
  errorComponent: () => { const router = useRouter(); return <p className="p-8">Profile couldn't load. <button onClick={() => void router.invalidate()}>Try again</button></p>; },
  component: MemberPage,
});
function MemberPage() {
  const { userId } = Route.useParams();
  const { data } = useSuspenseQuery(memberOptions(userId));
  const { user } = useAuth();
  const client = useQueryClient();
  const { data: followed, isPending: checking } = useQuery({ queryKey: ["follow-status", user?.id, userId], enabled: !!user,
    queryFn: async () => { const { data, error } = await supabase.from("follows").select("follower").eq("follower", user!.id).eq("following", userId).maybeSingle(); if (error) throw error; return !!data; } });
  const follow = useMutation({ mutationFn: async () => {
    if (!user) return;
    const { error } = followed ? await supabase.from("follows").delete().eq("follower", user.id).eq("following", userId) : await supabase.from("follows").insert({ follower: user.id, following: userId });
    if (error) throw error;
  }, onSuccess: () => { void client.invalidateQueries({ queryKey: ["member"] }); void client.invalidateQueries({ queryKey: ["follow-status"] }); }, onError: () => toast.error("Couldn't update following. Please try again.") });
  const { profile, followers, following, creations, look, rank } = data;
  return <div className="relative min-h-screen"><Glows /><div className="relative mx-auto max-w-[1000px] px-5 py-6 sm:px-8"><SiteHeader />
    <section className="glass mt-8 rounded-2xl p-6">
      <div className="flex flex-wrap items-center gap-4">
        <Link to="/profile/$userId" params={{ userId }} aria-label={`${profile.username}'s profile picture`} className="grid size-16 place-items-center rounded-2xl bg-grape/20 font-display text-3xl font-bold text-bright">{profile.username.slice(0,1).toUpperCase()}</Link>
        <div className="min-w-0 flex-1"><h1 className="font-display text-3xl font-extrabold"><UserName name={profile.username} color={look?.name_color} badge={look?.badge} rank={rank} /></h1><p className="mt-1 text-xs text-steel">Joined {new Date(profile.created_at).toLocaleDateString()}{look?.streak ? ` · 🔥 ${look.streak} day streak` : ''}</p></div>
        {user?.id === userId ? <Link to="/account" className="btn-ghost rounded-lg px-4 py-2 text-sm">Edit account</Link> : user ? <button disabled={checking || follow.isPending} onClick={() => follow.mutate()} className="btn-voxel rounded-lg px-5 py-2 text-sm disabled:opacity-50">{follow.isPending ? 'Saving…' : followed ? 'Unfollow' : 'Follow'}</button> : <Link to="/auth" className="btn-voxel rounded-lg px-4 py-2 text-sm">Sign in to follow</Link>}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">{[
        { title: 'Followers', rows: followers.map(f => ({ id: f.follower, name: f.profiles?.username ?? 'Member' })) },
        { title: 'Following', rows: following.map(f => ({ id: f.following, name: f.profiles?.username ?? 'Member' })) },
      ].map(group => <section key={group.title}><h2 className="text-sm font-bold">{group.title} ({group.rows.length}{group.rows.length === 100 ? '+' : ''})</h2><div className="mt-2 flex max-h-40 flex-wrap gap-2 overflow-auto text-xs">{group.rows.map(row => <UserName key={row.id} name={row.name} userId={row.id} />)}{!group.rows.length && <p className="text-steel">None yet</p>}</div></section>)}</div>
    </section>
    <section className="mt-6"><h2 className="font-display text-2xl font-bold">Forge creations</h2><div className="mt-3 grid gap-3 sm:grid-cols-2">{creations.map(c => <Link key={c.id} to="/forge" className="glass rounded-xl p-4"><h3 className="font-bold">{c.title}</h3><p className="text-xs text-steel">{c.kind}</p></Link>)}</div>{!creations.length && <p className="mt-3 text-sm text-steel">No shared creations yet.</p>}</section>
    <HubPosts authorId={userId} title={`${profile.username}'s posts`} />
  </div></div>;
}
