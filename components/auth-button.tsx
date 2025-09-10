"use client"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { LogOut, User, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { User as SupabaseUser } from "@supabase/supabase-js"

interface AuthButtonProps {
  user: SupabaseUser | null
}

export function AuthButton({ user }: AuthButtonProps) {
  const router = useRouter()
  const supabase = createClient()
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleSignOut = async () => {
    setIsSigningOut(true)
    try {
      await supabase.auth.signOut()
      router.refresh()
    } catch (error) {
      console.error("Error signing out:", error)
    } finally {
      // Keep loading state briefly for smooth transition
      setTimeout(() => setIsSigningOut(false), 500)
    }
  }

  if (user) {
    return (
      <div className="flex items-center gap-4 animate-in fade-in slide-in-from-right duration-300">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-emerald-600" />
          </div>
          <span className="hidden sm:inline">{user.email}</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleSignOut}
          disabled={isSigningOut}
          className="flex items-center gap-2 transition-all duration-200 hover:scale-105 bg-transparent"
        >
          {isSigningOut ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogOut className="h-4 w-4" />}
          {isSigningOut ? "Signing out..." : "Sign Out"}
        </Button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left duration-300">
      <Button
        variant="outline"
        size="sm"
        onClick={() => router.push("/auth/login")}
        className="transition-all duration-200 hover:scale-105"
      >
        Sign In
      </Button>
      <Button
        size="sm"
        onClick={() => router.push("/auth/sign-up")}
        className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-200 hover:scale-105"
      >
        Sign Up
      </Button>
    </div>
  )
}
