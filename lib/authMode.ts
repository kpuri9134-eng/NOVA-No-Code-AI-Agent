const explicitClerkToggle = process.env.NEXT_PUBLIC_ENABLE_CLERK?.trim().toLowerCase()

export const clerkPublishableKey =
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.trim() ?? ""

const hasPublicClerkConfig = clerkPublishableKey.length > 0

const allowGuestModeOverride =
  process.env.NODE_ENV !== "production" && explicitClerkToggle === "false"

export const isClerkEnabled = hasPublicClerkConfig && !allowGuestModeOverride

export const localGuestProfile = {
  name: "Local Developer",
  email: "local-dev@nova.local",
};
