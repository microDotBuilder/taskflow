import { format } from "date-fns"

interface CalendarHeaderProps {
  selectedDate: Date
}

export function CalendarHeader({ selectedDate }: CalendarHeaderProps) {
  return (
    <div className="text-center space-y-2">
      <h1 className="text-3xl font-bold text-foreground">Task Manager</h1>
      <p className="text-lg text-muted-foreground">{format(selectedDate, "EEEE, MMMM d, yyyy")}</p>
    </div>
  )
}
