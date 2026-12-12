CREATE TABLE public.follows (follower uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE, following uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(follower,following), CHECK(follower<>following));
CREATE INDEX follows_following_idx ON public.follows(following);
GRANT SELECT ON public.follows TO anon,authenticated;
GRANT INSERT,DELETE ON public.follows TO authenticated;
GRANT ALL ON public.follows TO service_role;
ALTER TABLE public.follows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public follower lists" ON public.follows FOR SELECT TO anon,authenticated USING(true);
CREATE POLICY "follow as self" ON public.follows FOR INSERT TO authenticated WITH CHECK(follower=auth.uid());
CREATE POLICY "unfollow as self" ON public.follows FOR DELETE TO authenticated USING(follower=auth.uid());
CREATE TABLE public.notifications(id uuid PRIMARY KEY DEFAULT gen_random_uuid(),recipient uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,actor uuid NOT NULL REFERENCES public.profiles(user_id) ON DELETE CASCADE,kind text NOT NULL CHECK(kind IN ('reaction','comment','follow')),source_id uuid NOT NULL,post_id uuid REFERENCES public.hub_posts(id) ON DELETE CASCADE,created_at timestamptz NOT NULL DEFAULT now(),read_at timestamptz,UNIQUE(recipient,actor,kind,source_id));
CREATE INDEX notifications_recipient_created_idx ON public.notifications(recipient,created_at DESC);
CREATE INDEX notifications_actor_idx ON public.notifications(actor);
CREATE INDEX notifications_post_idx ON public.notifications(post_id);
GRANT SELECT ON public.notifications TO authenticated;
GRANT UPDATE(read_at) ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "read own notifications" ON public.notifications FOR SELECT TO authenticated USING(recipient=auth.uid());
CREATE POLICY "mark own notifications read" ON public.notifications FOR UPDATE TO authenticated USING(recipient=auth.uid()) WITH CHECK(recipient=auth.uid());
CREATE FUNCTION public.notify_member_activity() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE target uuid; who uuid; source uuid; post uuid; event text;
BEGIN
IF TG_TABLE_NAME='follows' THEN target:=NEW.following; who:=NEW.follower; source:=NEW.follower; event:='follow';
ELSE SELECT user_id INTO target FROM public.hub_posts WHERE id=NEW.post_id; who:=NEW.user_id; post:=NEW.post_id;
IF TG_TABLE_NAME='post_comments' THEN source:=NEW.id; event:='comment'; ELSE source:=NEW.post_id; event:='reaction'; END IF;
END IF;
IF target IS NOT NULL AND target<>who THEN
INSERT INTO public.notifications(recipient,actor,kind,source_id,post_id) VALUES(target,who,event,source,post) ON CONFLICT(recipient,actor,kind,source_id) DO NOTHING;
END IF;
RETURN NEW;
END $$;
REVOKE ALL ON FUNCTION public.notify_member_activity() FROM PUBLIC;
CREATE TRIGGER notify_follow AFTER INSERT ON public.follows FOR EACH ROW EXECUTE FUNCTION public.notify_member_activity();
CREATE TRIGGER notify_reaction AFTER INSERT ON public.post_reactions FOR EACH ROW EXECUTE FUNCTION public.notify_member_activity();
CREATE TRIGGER notify_comment AFTER INSERT ON public.post_comments FOR EACH ROW EXECUTE FUNCTION public.notify_member_activity();
ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications;