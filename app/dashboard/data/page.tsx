"use client"

import { useContext } from "react"
import moment from "moment"
import { useQuery } from "convex/react"
import { Database, ImageIcon, MessageSquareText, BellRing, UserCircle2 } from "lucide-react"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { UserDetailContext } from "@/context/UserDetailsContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function DataPage() {
  const { userDetail } = useContext(UserDetailContext)
  const snapshot = useQuery(
    api.user.GetDashboardSnapshot,
    userDetail?._id ? { userId: userDetail._id as Id<"UserTable"> } : "skip"
  )

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Data</h2>
        <p className="text-slate-600">Live account data from all linked Convex tables.</p>
      </div>

      {snapshot ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <UserCircle2 className="h-5 w-5 text-blue-600" />
                  Account Record
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p><span className="font-semibold">Name:</span> {snapshot.profile.name}</p>
                <p><span className="font-semibold">Email:</span> {snapshot.profile.email}</p>
                <p><span className="font-semibold">Credits:</span> {snapshot.profile.token}</p>
                <p><span className="font-semibold">Subscription:</span> {snapshot.profile.subscription ?? "Free"}</p>
                <p><span className="font-semibold">Member since:</span> {moment(snapshot.profile.memberSince).format("lll")}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquareText className="h-5 w-5 text-emerald-600" />
                  Conversation Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p><span className="font-semibold">Total messages:</span> {snapshot.summary.totalMessages}</p>
                <p><span className="font-semibold">Active chat agents:</span> {snapshot.summary.activeChatAgents}</p>
                <p><span className="font-semibold">Agent chat rows:</span> {snapshot.tables.AgentChatHistoryTable}</p>
                <p><span className="font-semibold">Legacy chat rows:</span> {snapshot.tables.ChatHistoryTable}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-pink-600" />
                  Media Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p><span className="font-semibold">Total jobs:</span> {snapshot.summary.totalMediaJobs}</p>
                <p><span className="font-semibold">Generated images:</span> {snapshot.summary.generatedImages}</p>
                <p><span className="font-semibold">Generated videos:</span> {snapshot.summary.generatedVideos}</p>
                <p><span className="font-semibold">Pending:</span> {snapshot.summary.pendingMedia}</p>
                <p><span className="font-semibold">Failed:</span> {snapshot.summary.failedMedia}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-slate-700" />
                  Convex Table Counts
                </CardTitle>
                <p className="mt-1 text-sm text-slate-500">Every table currently contributing to the dashboard.</p>
              </div>
              <Badge variant="outline">{Object.keys(snapshot.tables).length} tables</Badge>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {Object.entries(snapshot.tables).map(([tableName, count]) => (
                <div
                  key={tableName}
                  className="rounded-xl border border-slate-200 px-4 py-3"
                >
                  <p className="text-sm font-medium text-slate-900">{tableName}</p>
                  <p className="mt-1 text-2xl font-bold text-slate-700">{count}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BellRing className="h-5 w-5 text-violet-600" />
                  Recent Notifications
                </CardTitle>
                <p className="mt-1 text-sm text-slate-500">Latest updates stored in `NotificationsTable`.</p>
              </div>
              <Badge variant="outline">{snapshot.summary.unreadNotifications} unread</Badge>
            </CardHeader>
            <CardContent className="space-y-3">
              {snapshot.recentNotifications.length === 0 ? (
                <p className="text-sm text-slate-500">No notifications yet.</p>
              ) : (
                snapshot.recentNotifications.map((notification) => (
                  <div key={notification._id} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-semibold text-slate-900">{notification.title}</p>
                      <Badge variant={notification.isRead ? "secondary" : "default"}>
                        {notification.isRead ? "Read" : "Unread"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{notification.message}</p>
                    <p className="mt-2 text-xs text-slate-500">{moment(notification.createdAt).fromNow()}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </>
      ) : null}
    </section>
  )
}
