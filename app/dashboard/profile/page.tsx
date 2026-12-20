"use client"

import Link from "next/link"
import { useContext } from "react"
import moment from "moment"
import { useQuery } from "convex/react"
import { BadgeCheck, Bot, Coins, Mail, MessageSquareText, Sparkles, User } from "lucide-react"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { UserDetailContext } from "@/context/UserDetailsContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function ProfilePage() {
  const { userDetail } = useContext(UserDetailContext)
  const snapshot = useQuery(
    api.user.GetDashboardSnapshot,
    userDetail?._id ? { userId: userDetail._id as Id<"UserTable"> } : "skip"
  )

  const displayName = snapshot?.profile.name || userDetail?.name || "User"
  const nameParts = displayName.trim().split(/\s+/).filter((part: string) => part.length > 0)
  const initials = nameParts.slice(0, 2).map((part: string) => part[0]?.toUpperCase()).join("") || "U"

  return (
    <section className="w-full space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-900 p-6 text-white shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Avatar size="lg" className="h-16 w-16 border border-white/20">
              <AvatarFallback className="bg-white/10 text-lg font-semibold text-white">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold">{displayName}</h1>
              <p className="text-sm text-slate-300">{snapshot?.profile.email || userDetail?.email || "-"}</p>
              <p className="mt-1 text-xs text-slate-400">
                Member since{" "}
                {snapshot ? moment(snapshot.profile.memberSince).format("ll") : "recently"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/15">
              <BadgeCheck className="h-3.5 w-3.5" />
              Active Account
            </Badge>
            <Badge className="bg-white/10 text-white hover:bg-white/10">
              <Sparkles className="h-3.5 w-3.5" />
              {snapshot?.profile.subscription ?? "Free Plan"}
            </Badge>
          </div>
        </div>
      </div>

      {snapshot ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="flex items-center gap-3 p-5">
                <div className="rounded-lg bg-blue-100 p-2 text-blue-700">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Name</p>
                  <p className="font-semibold text-slate-900">{snapshot.profile.name}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="flex items-center gap-3 p-5">
                <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email</p>
                  <p className="font-semibold text-slate-900">{snapshot.profile.email}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="flex items-center gap-3 p-5">
                <div className="rounded-lg bg-amber-100 p-2 text-amber-700">
                  <Coins className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Credits</p>
                  <p className="font-semibold text-slate-900">{snapshot.profile.token}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-slate-200 shadow-sm">
              <CardContent className="flex items-center gap-3 p-5">
                <div className="rounded-lg bg-violet-100 p-2 text-violet-700">
                  <MessageSquareText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Messages</p>
                  <p className="font-semibold text-slate-900">{snapshot.summary.totalMessages}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.35fr]">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle>Account Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Subscription</span>
                  <span className="font-medium text-slate-900">{snapshot.profile.subscription ?? "Free"}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Linked user records</span>
                  <span className="font-medium text-slate-900">{snapshot.profile.relatedUserRecords}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Agents created</span>
                  <span className="font-medium text-slate-900">{snapshot.summary.totalAgents}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Unread notifications</span>
                  <span className="font-medium text-slate-900">{snapshot.summary.unreadNotifications}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500">Media jobs</span>
                  <span className="font-medium text-slate-900">{snapshot.summary.totalMediaJobs}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Created Agents</CardTitle>
                  <p className="mt-1 text-sm text-slate-500">All agents linked to this account from Convex.</p>
                </div>
                <Badge variant="outline">
                  <Bot className="mr-1 h-3.5 w-3.5" />
                  {snapshot.summary.totalAgents}
                </Badge>
              </CardHeader>
              <CardContent>
                {snapshot.recentAgents.length === 0 ? (
                  <p className="text-sm text-slate-500">No agents created yet.</p>
                ) : (
                  <div className="space-y-3">
                    {snapshot.recentAgents.map((agent) => (
                      <div
                        key={agent._id}
                        className="rounded-2xl border border-slate-200 p-4"
                      >
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-slate-900">{agent.name}</p>
                              <Badge variant={agent.published ? "default" : "secondary"}>
                                {agent.published ? "Published" : "Draft"}
                              </Badge>
                            </div>
                            <p className="text-xs text-slate-500">{agent.agentId}</p>
                            <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                              <span>Tools: {agent.toolCount ?? 0}</span>
                              <span>Updated {moment(agent.updatedAt ?? agent.createdAt ?? agent._creationTime).fromNow()}</span>
                            </div>
                          </div>
                          <Button asChild variant="outline" size="sm">
                            <Link href={`/agent-builder/${agent.agentId}`}>Open Agent</Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      ) : null}
    </section>
  )
}
