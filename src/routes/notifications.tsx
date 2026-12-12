import { createFileRoute } from "@tanstack/react-router";
import { Glows, SiteHeader } from "@/components/SiteHeader";
import { NotificationList } from "@/components/Notifications";
export const Route = createFileRoute("/notifications")({
  staticData: { sitemap: false },
  head: () => ({ meta: [
    { title: "Notifications — BloxdStudio" }, { name: "description", content: "Your BloxdStudio reactions, comments and new followers." },
    { property: "og:title", content: "Notifications — BloxdStudio" }, { property: "og:description", content: "Your personal community activity." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }), component: NotificationsPage,
});
function NotificationsPage() {
  return <div className="relative min-h-screen"><Glows /><div className="relative mx-auto max-w-[1000px] px-5 py-6 sm:px-8"><SiteHeader /><h1 className="mt-8 font-display text-3xl font-extrabold">Notifications</h1><NotificationList /></div></div>;
}
