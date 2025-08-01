export interface Task {
  id: string
  title: string
  description?: string
  dueDate?: string
  priority: "Low" | "Medium" | "High"
  status: "Pending" | "In Progress" | "Completed"
  createdAt: string
}

export interface TaskState {
  tasks: Task[]
  searchQuery: string
  statusFilter: "All" | "Pending" | "In Progress" | "Completed"
  priorityFilter: "All" | "Low" | "Medium" | "High"
  sortBy: "dueDate" | "priority" | "createdAt"
  sortOrder: "asc" | "desc"
  groupByStatus: boolean
}
