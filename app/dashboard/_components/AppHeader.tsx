"use client"

import { useRouter } from "next/navigation"
import { useClerk } from "@clerk/nextjs"
import { Bot, Coins, LogOut, Search, UserCircle2 } from "lucide-react"
import { useContext, useState } from "react"
import { Input } from "@/components/ui/input"
import NotificationBell from "./NotificationBell"
import { isClerkEnabled } from "@/lib/authMode"
import { UserDetailContext } from "@/context/UserDetailsContext"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type AuthenticatedUserSeed = {
  name: string
  email: string
}

function getInitials(displayName: string) {
  const nameParts = displayName.trim().split(/\s+/).filter((part: string) => part.length > 0)
  return nameParts.slice(0, 2).map((part: string) => part[0]?.toUpperCase()).join("") || "U"
}

function GuestUserBadge() {
  return (
    <div className="flex h-10 min-w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 px-3 text-sm font-medium text-white">
      Guest
    </div>
  )
}

function ClerkUserMenu({
  initialUser,
}: {
  initialUser: AuthenticatedUserSeed | null
}) {
  const router = useRouter()
  const { signOut } = useClerk()
  const { userDetail } = useContext(UserDetailContext)
  const [isSigningOut, setIsSigningOut] = useState(false)

  const displayName = userDetail?.name?.trim() || initialUser?.name?.trim() || initialUser?.email || "User"
  const email = userDetail?.email || initialUser?.email || "No email"
  const initials = getInitials(displayName)
  const credits = userDetail?.token ?? 0

  const handleSignOut = async () => {
    try {
      setIsSigningOut(true)
      await signOut({ redirectUrl: "/sign-in" })
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-2.5 py-1.5 text-left text-white transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <Avatar size="lg" className="border border-white/20">
            <AvatarFallback className="bg-amber-500/80 text-xs font-semibold text-white">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="hidden min-w-0 md:block">
            <p className="max-w-40 truncate text-sm font-medium">{displayName}</p>
            <p className="max-w-44 truncate text-xs text-slate-300">{email}</p>
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="space-y-1">
          <div className="flex items-start gap-3">
            <Avatar size="lg">
              <AvatarFallback className="bg-slate-900 text-white">{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate font-semibold text-slate-900">{displayName}</p>
              <p className="truncate text-xs font-normal text-slate-500">{email}</p>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => router.push("/dashboard/profile")}>
          <UserCircle2 />
          View Profile
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => router.push("/dashboard/ai-agents")}>
          <Bot />
          View Agents
        </DropdownMenuItem>
        <DropdownMenuItem className="cursor-default">
          <Coins />
          Credits: {credits.toLocaleString()}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={(event) => {
            event.preventDefault()
            void handleSignOut()
          }}
          disabled={isSigningOut}
        >
          <LogOut />
          {isSigningOut ? "Logging out..." : "Log Out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default function AppHeader({
  initialUser,
}: {
  initialUser: AuthenticatedUserSeed | null
}) {
  return (
    <header className="w-full border-b border-slate-700/60 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-4 py-4 md:px-8">
      <div className="flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-wide text-white">
              NOVA <span className="text-blue-400">Dashboard</span>
            </h1>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-white/10 px-4 py-2 md:flex">
          <Search className="h-4 w-4 text-slate-300" />
          <Input
            placeholder="Search agents, tools..."
            className="w-80 border-0 bg-transparent text-white placeholder:text-slate-400 focus-visible:ring-0"
          />
        </div>

        <div className="flex items-center gap-4">
          <NotificationBell />
          <div className="h-8 w-[1px] bg-white/20"></div>
          {isClerkEnabled ? <ClerkUserMenu initialUser={initialUser} /> : <GuestUserBadge />}
        </div>
      </div>
    </header>
  )
}
