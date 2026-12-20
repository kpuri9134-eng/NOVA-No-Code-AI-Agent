"use client"

import { useContext, useEffect, useRef } from "react"
import { useMutation, useQuery } from "convex/react"
import { useToast } from "@/components/ui/use-toast"
import { UserDetailContext } from "@/context/UserDetailsContext"
import { api } from "@/convex/_generated/api"
import { localGuestProfile, isClerkEnabled } from "@/lib/authMode"
import { Id } from "@/convex/_generated/dataModel"

type AuthenticatedUserSeed = {
  name: string
  email: string
}

function syncUserDetail(
  setUserDetail: React.Dispatch<
    React.SetStateAction<{
      _id?: string
      name?: string
      email?: string
      token?: number
    } | null>
  >,
  user: {
    _id: Id<"UserTable">
    name: string
    email: string
    token: number
  }
) {
  setUserDetail((previous) => {
    if (
      previous?._id === user._id &&
      previous.name === user.name &&
      previous.email === user.email &&
      previous.token === user.token
    ) {
      return previous
    }

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
      token: user.token,
    }
  })
}

function ConvexUserInitializer({
  seedUser,
  errorTitle,
}: {
  seedUser: AuthenticatedUserSeed | null
  errorTitle: string
}) {
  const { setUserDetail } = useContext(UserDetailContext)
  const { toast } = useToast()
  const createUserMutation = useMutation(api.user.CreateNewUser)
  const createAttemptedForEmail = useRef<string | null>(null)
  const existingUser = useQuery(
    api.user.GetUserByEmail,
    seedUser?.email ? { email: seedUser.email } : "skip"
  )

  useEffect(() => {
    createAttemptedForEmail.current = null
  }, [seedUser?.email])

  useEffect(() => {
    if (!seedUser?.email) {
      return
    }

    if (existingUser === undefined) {
      return
    }

    if (existingUser) {
      syncUserDetail(setUserDetail, existingUser)
      return
    }

    if (createAttemptedForEmail.current === seedUser.email) {
      return
    }

    createAttemptedForEmail.current = seedUser.email

    const initializeUser = async () => {
      try {
        const userData = await createUserMutation({
          name: seedUser.name,
          email: seedUser.email,
        })

        if (userData?._id) {
          syncUserDetail(setUserDetail, {
            _id: userData._id as Id<"UserTable">,
            name: userData.name,
            email: userData.email,
            token: userData.token,
          })
        }
      } catch (error) {
        toast({
          title: errorTitle,
          description: error instanceof Error ? error.message : "Failed to initialize user",
          variant: "destructive",
        })
      }
    }

    void initializeUser()
  }, [createUserMutation, errorTitle, existingUser, seedUser, setUserDetail, toast])

  return null
}

export default function UserInitializer({
  initialUser,
}: {
  initialUser?: AuthenticatedUserSeed | null
}) {
  return isClerkEnabled ? (
    <ConvexUserInitializer
      seedUser={initialUser ?? null}
      errorTitle="Initialization error"
    />
  ) : (
    <ConvexUserInitializer
      seedUser={localGuestProfile}
      errorTitle="Guest initialization error"
    />
  )
}
