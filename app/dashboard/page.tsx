"use client";

import { useContext } from "react";
import { useQuery } from "convex/react";
import { Bot, Coins, Database, ImageIcon, MessageSquareText, BellRing } from "lucide-react";
import CreateAgentSection from "./_components/CreateAgentSection";
import AiAgentTab from "./_components/AiAgentTab";
import { UserDetailContext } from "@/context/UserDetailsContext";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { Card, CardContent } from "@/components/ui/card";

const SUMMARY_CARDS = [
  {
    key: "credits",
    title: "Credits",
    icon: Coins,
    accent: "bg-amber-100 text-amber-700",
    getValue: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      snapshot.profile.token.toLocaleString(),
    getDescription: () => "Available to create and test agents",
  },
  {
    key: "agents",
    title: "Agents",
    icon: Bot,
    accent: "bg-blue-100 text-blue-700",
    getValue: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      snapshot.summary.totalAgents.toString(),
    getDescription: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      `${snapshot.summary.publishedAgents} published, ${snapshot.summary.draftAgents} drafts`,
  },
  {
    key: "messages",
    title: "Chat Messages",
    icon: MessageSquareText,
    accent: "bg-emerald-100 text-emerald-700",
    getValue: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      snapshot.summary.totalMessages.toString(),
    getDescription: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      `${snapshot.summary.activeChatAgents} active chat agents`,
  },
  {
    key: "notifications",
    title: "Notifications",
    icon: BellRing,
    accent: "bg-violet-100 text-violet-700",
    getValue: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      snapshot.summary.totalNotifications.toString(),
    getDescription: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      `${snapshot.summary.unreadNotifications} unread updates`,
  },
  {
    key: "media",
    title: "Media Jobs",
    icon: ImageIcon,
    accent: "bg-pink-100 text-pink-700",
    getValue: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      snapshot.summary.totalMediaJobs.toString(),
    getDescription: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      `${snapshot.summary.generatedImages} images, ${snapshot.summary.generatedVideos} videos`,
  },
  {
    key: "tables",
    title: "Convex Tables",
    icon: Database,
    accent: "bg-slate-100 text-slate-700",
    getValue: (snapshot: NonNullable<ReturnType<typeof useDashboardSnapshot>>) =>
      Object.keys(snapshot.tables).length.toString(),
    getDescription: () => "Live dashboard data sources",
  },
];

function useDashboardSnapshot() {
  const { userDetail } = useContext(UserDetailContext);

  return useQuery(
    api.user.GetDashboardSnapshot,
    userDetail?._id ? { userId: userDetail._id as Id<"UserTable"> } : "skip"
  );
}

export default function DashboardPage() {
  const snapshot = useDashboardSnapshot();

  return (
    <div className="mx-auto w-full space-y-8">
      {snapshot ? (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {SUMMARY_CARDS.map((card) => {
              const Icon = card.icon;

              return (
                <Card key={card.key} className="border-slate-200 shadow-sm">
                  <CardContent className="flex items-start justify-between p-5">
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-slate-500">{card.title}</p>
                      <p className="text-3xl font-bold text-slate-900">{card.getValue(snapshot)}</p>
                      <p className="text-sm text-slate-500">{card.getDescription(snapshot)}</p>
                    </div>
                    <div className={`rounded-2xl p-3 ${card.accent}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </section>
        </>
      ) : null}

      <CreateAgentSection />
      <AiAgentTab />
    </div>
  );
}
