"use client"

import { useState, useCallback, useMemo } from "react"
import type { Task, TaskFilters } from "@/types/task"

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filters, setFilters] = useState<TaskFilters>({
    searchQuery: "",
    statusFilter: "All",
    priorityFilter: "All",
    sortBy: "createdAt",
    sortOrder: "desc",
    groupByStatus: false,
  })

  const addTask = useCallback((taskData: Omit<Task, "id" | "createdAt">) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [...prev, newTask])
  }, [])

  const updateTask = useCallback((updatedTask: Task) => {
    setTasks((prev) => prev.map((task) => (task.id === updatedTask.id ? updatedTask : task)))
  }, [])

  const deleteTask = useCallback((taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
  }, [])

  const updateFilters = useCallback((newFilters: Partial<TaskFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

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
          const priorityOrder = { High: 3, Medium: 2, Low: 1 }
          comparison = priorityOrder[b.priority] - priorityOrder[a.priority]
          break
        case "createdAt":
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          break
      }

      return filters.sortOrder === "asc" ? comparison : -comparison
    })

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

  return {
    tasks,
    filters,
    filteredAndSortedTasks,
    groupedTasks,
    addTask,
    updateTask,
    deleteTask,
    updateFilters,
  }
}
