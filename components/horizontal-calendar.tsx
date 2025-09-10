"use client"

import { useState, useRef } from "react"
import { format, addDays, startOfWeek, isSameDay } from "date-fns"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Task, Priority } from "@/app/page"

interface HorizontalCalendarProps {
  selectedDate: Date
  onDateSelect: (date: Date) => void
  getTasksForDate: (date: Date) => Task[]
}

export function HorizontalCalendar({ selectedDate, onDateSelect, getTasksForDate }: HorizontalCalendarProps) {
  const [weekStart, setWeekStart] = useState(() => startOfWeek(selectedDate))
  const scrollRef = useRef<HTMLDivElement>(null)

  const dates = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))

  const scrollToDate = (direction: "left" | "right") => {
    const newWeekStart = addDays(weekStart, direction === "left" ? -7 : 7)
    setWeekStart(newWeekStart)
  }

  const getPriorityIndicators = (tasks: Task[]) => {
    const priorities: Priority[] = ["high", "medium", "low"]
    return priorities.filter((priority) => tasks.some((task) => task.priority === priority && !task.completed))
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        <Button variant="outline" size="icon" onClick={() => scrollToDate("left")} className="h-8 w-8">
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <h2 className="text-lg font-semibold">{format(weekStart, "MMM yyyy")}</h2>

        <Button variant="outline" size="icon" onClick={() => scrollToDate("right")} className="h-8 w-8">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div ref={scrollRef} className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 justify-center">
        {dates.map((date) => {
          const tasks = getTasksForDate(date)
          const priorityIndicators = getPriorityIndicators(tasks)
          const isSelected = isSameDay(date, selectedDate)
          const isToday = isSameDay(date, new Date())

          return (
            <button
              key={date.toISOString()}
              onClick={() => onDateSelect(date)}
              className={cn(
                "flex-shrink-0 w-16 h-20 rounded-lg border-2 transition-all duration-200",
                "flex flex-col items-center justify-center gap-1 p-2",
                "hover:border-primary/50 hover:bg-accent/50",
                isSelected && "border-primary bg-primary text-primary-foreground",
                !isSelected && isToday && "border-accent bg-accent/20",
                !isSelected && !isToday && "border-border bg-card",
              )}
            >
              <span className="text-xs font-medium">{format(date, "EEE")}</span>
              <span className="text-lg font-bold">{format(date, "d")}</span>

              {priorityIndicators.length > 0 && (
                <div className="flex gap-1">
                  {priorityIndicators.slice(0, 3).map((priority) => (
                    <div
                      key={priority}
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        priority === "high" && "bg-red-500",
                        priority === "medium" && "bg-yellow-500",
                        priority === "low" && "bg-green-500",
                        isSelected && "bg-primary-foreground",
                      )}
                    />
                  ))}
                </div>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
