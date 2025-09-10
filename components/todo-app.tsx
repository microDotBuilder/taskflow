"use client";

import { useState, useEffect } from "react";
import { CalendarHeader } from "@/components/calendar-header";
import { HorizontalCalendar } from "@/components/horizontal-calendar";
import { TaskList } from "@/components/task-list";
import { AddTaskDialog } from "@/components/add-task-dialog";
import { FilterBar } from "@/components/filter-bar";
import { Button } from "@/components/ui/button";
import { Plus, ArrowLeft } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { fetchTasks } from "@/app/utils/fetch";

export type Priority = "high" | "medium" | "low" | "urgent";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  dueDate: Date;
  completed: boolean;
  createdAt: Date;
  user_id: string;
}

interface TodoAppProps {
  onBackToHome: () => void;
  user: User | null;
}

export function TodoApp({ onBackToHome, user }: TodoAppProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");
  const [showCompleted, setShowCompleted] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    if (!user) {
      router.push("/auth/login");
      return;
    }
  }, [user, router]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      setLoading(true);
      const { data, error } = await fetchTasks(user);
      if (error) {
        console.error("Error loading tasks:", error);
        return;
      }
      const formattedTasks: Task[] = (data || []).map((task) => ({
        id: task.id,
        title: task.title,
        description: task.description,
        priority: task.priority as Priority,
        dueDate: new Date(task.due_date),
        completed: task.completed,
        createdAt: new Date(task.created_at),
        user_id: task.user_id,
      }));
      setTasks(formattedTasks);
      setLoading(false);
    })();
  }, []);

  // Filter tasks based on selected date, priority, and completion status
  useEffect(() => {
    let filtered = tasks.filter((task) => {
      const taskDate = new Date(task.dueDate);
      const selectedDateStr = selectedDate.toDateString();
      const taskDateStr = taskDate.toDateString();

      return taskDateStr === selectedDateStr;
    });

    if (priorityFilter !== "all") {
      filtered = filtered.filter((task) => task.priority === priorityFilter);
    }

    if (!showCompleted) {
      filtered = filtered.filter((task) => !task.completed);
    }

    setFilteredTasks(filtered);
  }, [tasks, selectedDate, priorityFilter, showCompleted]);

  const addTask = async (
    taskData: Omit<Task, "id" | "createdAt" | "user_id">
  ) => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from("todos")
        .insert({
          title: taskData.title,
          description: taskData.description,
          priority: taskData.priority,
          due_date: taskData.dueDate.toISOString().split("T")[0],
          completed: taskData.completed,
          user_id: user.id,
        })
        .select()
        .single();

      if (error) {
        console.error("Error adding task:", error);
        return;
      }

      const newTask: Task = {
        id: data.id,
        title: data.title,
        description: data.description,
        priority: data.priority as Priority,
        dueDate: new Date(data.due_date),
        completed: data.completed,
        createdAt: new Date(data.created_at),
        user_id: data.user_id,
      };

      setTasks((prev) => [newTask, ...prev]);
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const toggleTask = async (taskId: string) => {
    if (!user) return;

    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    try {
      const { error } = await supabase
        .from("todos")
        .update({ completed: !task.completed })
        .eq("id", taskId)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error toggling task:", error);
        return;
      }

      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId ? { ...task, completed: !task.completed } : task
        )
      );
    } catch (error) {
      console.error("Error toggling task:", error);
    }
  };

  const deleteTask = async (taskId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from("todos")
        .delete()
        .eq("id", taskId)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error deleting task:", error);
        return;
      }

      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const getTasksForDate = (date: Date) => {
    return tasks.filter((task) => {
      const taskDate = new Date(task.dueDate);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={onBackToHome}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </div>

        <CalendarHeader selectedDate={selectedDate} />

        <HorizontalCalendar
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          getTasksForDate={getTasksForDate}
        />

        <div className="flex items-center justify-between">
          <FilterBar
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            showCompleted={showCompleted}
            onShowCompletedChange={setShowCompleted}
          />

          <Button
            onClick={() => setIsAddDialogOpen(true)}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Task
          </Button>
        </div>

        <TaskList
          tasks={filteredTasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
        />

        <AddTaskDialog
          isOpen={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onAddTask={addTask}
          selectedDate={selectedDate}
        />
      </div>
    </div>
  );
}
