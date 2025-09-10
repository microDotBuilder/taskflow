"use client"

import { useState, useEffect } from "react"
import { HomePage } from "@/components/home-page"
import { TodoApp } from "@/components/todo-app"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

export default function App() {
  const [currentView, setCurrentView] = useState<"home" | "app">("home")
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [previousUser, setPreviousUser] = useState<User | null>(null)

  useEffect(() => {
    const supabase = createClient()

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const newUser = session?.user ?? null

      if (user !== newUser) {
        setIsTransitioning(true)
        setPreviousUser(user)

        // Delay the user update to allow for smooth transition
        setTimeout(() => {
          setUser(newUser)
          setIsTransitioning(false)
          setPreviousUser(null)

          // Auto-navigate to home on sign out, stay on current view on sign in
          if (!newUser && user) {
            setCurrentView("home")
          }
        }, 300)
      }

      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-blue-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          <p className="text-gray-600 animate-pulse">Loading your workspace...</p>
        </div>
      </div>
    )
  }

  if (isTransitioning) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-blue-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          <p className="text-gray-600 animate-pulse">
            {previousUser && !user ? "Signing you out..." : "Updating your session..."}
          </p>
        </div>
      </div>
    )
  }

  if (currentView === "app") {
    return (
      <div className="animate-in fade-in duration-500">
        <TodoApp user={user} onBackToHome={() => setCurrentView("home")} />
      </div>
    )
  }

  return (
    <div className="animate-in fade-in duration-500">
      <HomePage user={user} onGetStarted={() => setCurrentView("app")} />
    </div>
  )
}
