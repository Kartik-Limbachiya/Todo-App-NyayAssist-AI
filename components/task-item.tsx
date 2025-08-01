"use client"

import { useDispatch } from "react-redux"
import { deleteTaskAsync } from "@/store/tasksSlice"
import type { Task } from "@/types/task"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { TaskForm } from "./task-form"
import { useToast } from "@/hooks/use-toast"
import { AppDispatch } from "@/store/store"

interface TaskItemProps {
  task: Task
}

const priorityColors = {
  Low: "border-transparent bg-blue-500 text-white",
  Medium: "border-transparent bg-yellow-500 text-white",
  High: "border-transparent bg-red-500 text-white",
};

const statusColors = {
  Pending: "border-transparent bg-orange-500 text-white",
  "In Progress": "border-transparent bg-red-500 text-white",
  Completed: "border-transparent bg-green-500 text-white",
};

export function TaskItem({ task }: TaskItemProps) {
  const dispatch = useDispatch<AppDispatch>()
  const { toast } = useToast()

  const handleDelete = () => {
    dispatch(deleteTaskAsync(task.id))
    toast({
      title: "Success",
      description: "Task deleted successfully",
    })
  }

  const formatDateTime = (dateString?: string) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString)
      const hasTime = date.getHours() !== 0 || date.getMinutes() !== 0
      
      const options: Intl.DateTimeFormatOptions = {
        year: "numeric",
        month: "short",
        day: "numeric",
        ...(hasTime && { hour: 'numeric', minute: 'numeric', hour12: true })
      }
      
      return date.toLocaleDateString("en-US", options)
    } catch {
      return dateString
    }
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "Completed"

  return (
    <Card className={`transition-all hover:shadow-md ${isOverdue ? "border-red-500 dark:border-red-700" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg leading-tight">{task.title}</h3>
            {task.description && <p className="text-sm text-muted-foreground mt-1">{task.description}</p>}
          </div>
          <div className="flex space-x-2 ml-4">
            <TaskForm
              task={task}
              trigger={
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="bg-green-600 hover:bg-green-700 text-white border-0 dark:bg-orange-500 dark:hover:bg-orange-600"
                >
                  Edit
                </Button>
              }
            />
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="bg-red-600 hover:bg-red-700 text-white border-0 dark:bg-red-500 dark:hover:bg-red-600">
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Task</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete "{task.title}"? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge className={statusColors[task.status]}>{task.status}</Badge>
          <Badge className={priorityColors[task.priority]}>{task.priority}</Badge>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
          {task.dueDate && (
            <div className={`flex items-center gap-1 ${isOverdue ? "text-red-600 dark:text-red-400" : ""}`}>
              <span>📅 Due: {formatDateTime(task.dueDate)}</span>
              {isOverdue && <span className="text-red-600 dark:text-red-400 font-medium">(Overdue)</span>}
            </div>
          )}
          <div className="flex items-center gap-1">
            <span>🕒 Created: {formatDateTime(task.createdAt)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}