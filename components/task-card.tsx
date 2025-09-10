"use client"

import { format } from "date-fns"
import { Trash2, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import type { Task } from "@/app/page"

interface TaskCardProps {
  task: Task
  onToggle: () => void
  onDelete: () => void
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-l-red-500 bg-red-50/50"
      case "medium":
        return "border-l-yellow-500 bg-yellow-50/50"
      case "low":
        return "border-l-green-500 bg-green-50/50"
      default:
        return "border-l-gray-300 bg-gray-50/50"
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "High Priority"
      case "medium":
        return "Medium Priority"
      case "low":
        return "Low Priority"
      default:
        return "No Priority"
    }
  }

  return (
    <Card
      className={cn(
        "p-4 border-l-4 transition-all duration-200 hover:shadow-md",
        getPriorityColor(task.priority),
        task.completed && "opacity-60",
      )}
    >
      <div className="flex items-start gap-3">
        <Checkbox checked={task.completed} onCheckedChange={onToggle} className="mt-1" />

        <div className="flex-1 space-y-2">
          <div className="flex items-start justify-between">
            <h4 className={cn("font-medium text-foreground", task.completed && "line-through text-muted-foreground")}>
              {task.title}
            </h4>

            <Button
              variant="ghost"
              size="icon"
              onClick={onDelete}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          {task.description && (
            <p className={cn("text-sm text-muted-foreground", task.completed && "line-through")}>{task.description}</p>
          )}

          <div className="flex items-center justify-between text-xs">
            <span
              className={cn(
                "px-2 py-1 rounded-full font-medium",
                task.priority === "high" && "bg-red-100 text-red-700",
                task.priority === "medium" && "bg-yellow-100 text-yellow-700",
                task.priority === "low" && "bg-green-100 text-green-700",
                task.priority === "none" && "bg-gray-100 text-gray-700",
              )}
            >
              {getPriorityLabel(task.priority)}
            </span>

            <div className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{format(task.dueDate, "h:mm a")}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
