"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, CheckCircle2, Filter, Zap, ArrowRight, Star, Clock, Target, Sparkles, User } from "lucide-react"
import { AuthButton } from "@/components/auth-button"
import type { User as SupabaseUser } from "@supabase/supabase-js"

interface HomePageProps {
  onGetStarted: () => void
  user: SupabaseUser | null
}

export function HomePage({ onGetStarted, user }: HomePageProps) {
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const animateElements = () => {
      if (heroRef.current) {
        heroRef.current.style.opacity = "0"
        heroRef.current.style.transform = "translateY(30px)"
        heroRef.current.style.transition = "all 0.8s ease-out"

        setTimeout(() => {
          if (heroRef.current) {
            heroRef.current.style.opacity = "1"
            heroRef.current.style.transform = "translateY(0)"
          }
        }, 100)
      }

      if (featuresRef.current) {
        const featureCards = featuresRef.current.querySelectorAll(".feature-card")
        featureCards.forEach((card, index) => {
          const element = card as HTMLElement
          element.style.opacity = "0"
          element.style.transform = "translateY(40px)"
          element.style.transition = "all 0.6s ease-out"

          setTimeout(
            () => {
              element.style.opacity = "1"
              element.style.transform = "translateY(0)"
            },
            300 + index * 150,
          )
        })
      }

      if (ctaRef.current) {
        ctaRef.current.style.opacity = "0"
        ctaRef.current.style.transform = "translateY(30px)"
        ctaRef.current.style.transition = "all 0.8s ease-out"

        setTimeout(() => {
          if (ctaRef.current) {
            ctaRef.current.style.opacity = "1"
            ctaRef.current.style.transform = "translateY(0)"
          }
        }, 800)
      }
    }

    animateElements()
  }, [])

  const features = [
    {
      icon: Calendar,
      title: "Smart Calendar View",
      description:
        "Navigate through days and weeks with an intuitive horizontal calendar that shows task priorities at a glance.",
      color: "bg-emerald-50 text-emerald-600 border-emerald-200",
    },
    {
      icon: Target,
      title: "Priority Management",
      description:
        "Organize tasks with visual priority levels - high, medium, low - with color-coded indicators for instant recognition.",
      color: "bg-blue-50 text-blue-600 border-blue-200",
    },
    {
      icon: Filter,
      title: "Advanced Filtering",
      description: "Filter tasks by priority level and completion status to focus on what matters most to you.",
      color: "bg-purple-50 text-purple-600 border-purple-200",
    },
    {
      icon: Zap,
      title: "Fluid Experience",
      description:
        "Enjoy smooth animations and responsive design that makes task management feel effortless and engaging.",
      color: "bg-orange-50 text-orange-600 border-orange-200",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      {/* Navigation Header */}
      <nav className="relative z-10 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">TaskFlow</span>
          </div>
          <AuthButton user={user} />
        </div>
      </nav>

      {/* Hero Section */}
      <div ref={heroRef} className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10" />
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Sparkles className="h-4 w-4" />
            Modern Task Management
          </div>

          {user ? (
            <>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Welcome back,
                <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent block">
                  {user.email?.split("@")[0] || "User"}
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                Ready to tackle your tasks? Your personalized dashboard is waiting with all your priorities organized
                and ready to go.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Button
                  onClick={onGetStarted}
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Open My Tasks
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </>
          ) : (
            <>
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                Organize Your Life with
                <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent block">
                  Smart Priorities
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
                Experience the future of task management with our intuitive calendar view, smart priority system, and
                fluid animations that make productivity feel effortless.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Button
                  onClick={onGetStarted}
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg font-semibold rounded-xl border-2 hover:bg-gray-50 transition-all duration-300 bg-transparent"
                >
                  Watch Demo
                </Button>
              </div>
            </>
          )}

          {/* Preview Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-2">{user ? "Your Tasks" : "Today's Tasks"}</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600">
                      {user ? "Complete project review" : "Review project proposal"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-gray-600">
                      {user ? "Prepare for client meeting" : "Team standup meeting"}
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Calendar className="h-8 w-8 text-emerald-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Smart Calendar</h3>
              <p className="text-sm text-gray-600">Navigate through weeks with priority indicators</p>
            </Card>

            <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <Filter className="h-8 w-8 text-blue-600 mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Advanced Filters</h3>
              <p className="text-sm text-gray-600">Focus on what matters with smart filtering</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      {!user && (
        <div ref={featuresRef} className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4 px-4 py-2">
                <Star className="h-4 w-4 mr-2" />
                Key Features
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Everything you need to stay organized</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Powerful features designed to make task management intuitive, efficient, and enjoyable.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="feature-card p-8 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className={`inline-flex p-3 rounded-xl mb-6 ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      {!user && (
        <div className="py-16 bg-gradient-to-r from-emerald-600 to-blue-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="grid md:grid-cols-3 gap-8 text-white">
              <div>
                <div className="text-4xl font-bold mb-2">10k+</div>
                <div className="text-emerald-100">Tasks Completed</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">99%</div>
                <div className="text-emerald-100">User Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-emerald-100">Always Available</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      {!user && (
        <div ref={ctaRef} className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to transform your productivity?</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Join thousands of users who have revolutionized their task management with our intuitive platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Start Managing Tasks
              </Button>
            </div>

            <div className="flex items-center justify-center gap-6 mt-12 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Free to start</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-600" />
                <span>Setup in 2 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-emerald-600" />
                <span>No credit card required</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Personalized Dashboard Preview for Authenticated Users */}
      {user && (
        <div className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4 px-4 py-2">
                <User className="h-4 w-4 mr-2" />
                Your Dashboard
              </Badge>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Your productivity at a glance</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Track your progress and stay on top of your priorities with personalized insights.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="p-6 text-center border-0 shadow-lg">
                <div className="text-3xl font-bold text-emerald-600 mb-2">0</div>
                <div className="text-gray-600">Tasks Today</div>
              </Card>
              <Card className="p-6 text-center border-0 shadow-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">0</div>
                <div className="text-gray-600">Completed This Week</div>
              </Card>
              <Card className="p-6 text-center border-0 shadow-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">0</div>
                <div className="text-gray-600">High Priority</div>
              </Card>
            </div>

            <div className="text-center">
              <Button
                onClick={onGetStarted}
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-12 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Open Task Manager
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
