"use client"

import { useMemo } from "react"
import { useSelector } from "react-redux"
import { RootState } from "@/store/store"
import { TaskItem } from "./task-item"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Task } from "@/types/task"

export function TaskList() {
  const { tasks, ...filters } = useSelector((state: RootState) => state.tasks)

  const filteredAndSortedTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        (task.description?.toLowerCase().includes(filters.searchQuery.toLowerCase()) ?? false)

      const matchesStatus = filters.statusFilter === "All" || task.status === filters.statusFilter
      const matchesPriority = filters.priorityFilter === "All" || task.priority === filters.priorityFilter

      return matchesSearch && matchesStatus && matchesPriority
    })

    // Sort tasks
    filtered.sort((a, b) => {
      let comparison = 0

      switch (filters.sortBy) {
        case "dueDate":
          const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Number.POSITIVE_INFINITY
          const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Number.POSITIVE_INFINITY
          comparison = aDate - bDate
          break
        case "priority":
          const priorityOrder = { Low: 1, Medium: 2, High: 3 }
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority]
          break
        case "createdAt":
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          break
      }

      // For descending order, we multiply by -1.
      // Exception: For priority, descending should show High first, so we reverse the comparison.
      if (filters.sortOrder === 'desc') {
        if (filters.sortBy === 'priority') {
          return -comparison; // High -> Low
        }
        return -comparison;
      }
      
      if (filters.sortBy === 'priority') {
        return comparison; // Low -> High
      }
      return comparison;
    })

    // A more standard way of sorting priority is High to Low by default.
    // So let's make descending the default for priority.
    if (filters.sortBy === 'priority' && filters.sortOrder === 'asc') {
        // Ascending for priority means we want Low -> High
        // But our comparison is High -> Low so we flip it
        return filtered.reverse();
    }


    return filtered
  }, [tasks, filters])

  const groupedTasks = useMemo(() => {
    if (!filters.groupByStatus) return null

    const groups: Record<string, Task[]> = {
      Pending: [],
      "In Progress": [],
      Completed: [],
    }

    filteredAndSortedTasks.forEach((task) => {
      groups[task.status].push(task)
    })

    return groups
  }, [filteredAndSortedTasks, filters.groupByStatus])

  if (filteredAndSortedTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground text-lg mb-2">No tasks found</div>
        <p className="text-sm text-muted-foreground">
          {filters.searchQuery || filters.statusFilter !== "All" || filters.priorityFilter !== "All"
            ? "Try adjusting your search or filters"
            : "Create your first task to get started"}
        </p>
      </div>
    )
  }

  if (filters.groupByStatus && groupedTasks) {
    return (
      <div className="space-y-6">
        {Object.entries(groupedTasks).map(([status, statusTasks]) => {
          if (statusTasks.length === 0) return null

          return (
            <Card key={status}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {status}
                  <Badge variant="secondary">{statusTasks.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {statusTasks.map((task) => (
                    <TaskItem key={task.id} task={task} />
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {filteredAndSortedTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}