"use client"

import { Filter, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { Priority } from "@/app/page"

interface FilterBarProps {
  priorityFilter: Priority | "all"
  onPriorityFilterChange: (filter: Priority | "all") => void
  showCompleted: boolean
  onShowCompletedChange: (show: boolean) => void
}

export function FilterBar({
  priorityFilter,
  onPriorityFilterChange,
  showCompleted,
  onShowCompletedChange,
}: FilterBarProps) {
  const priorityOptions: { value: Priority | "all"; label: string; color?: string }[] = [
    { value: "all", label: "All Priorities" },
    { value: "high", label: "High Priority", color: "text-red-600" },
    { value: "medium", label: "Medium Priority", color: "text-yellow-600" },
    { value: "low", label: "Low Priority", color: "text-green-600" },
    { value: "none", label: "No Priority", color: "text-gray-600" },
  ]

  const currentFilter = priorityOptions.find((option) => option.value === priorityFilter)

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Filter className="h-4 w-4" />
            <span className={currentFilter?.color}>{currentFilter?.label}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {priorityOptions.map((option) => (
            <DropdownMenuItem
              key={option.value}
              onClick={() => onPriorityFilterChange(option.value)}
              className={cn(option.color, priorityFilter === option.value && "bg-accent")}
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Button
        variant="outline"
        onClick={() => onShowCompletedChange(!showCompleted)}
        className="flex items-center gap-2"
      >
        {showCompleted ? (
          <>
            <EyeOff className="h-4 w-4" />
            Hide Completed
          </>
        ) : (
          <>
            <Eye className="h-4 w-4" />
            Show Completed
          </>
        )}
      </Button>
    </div>
  )
}
