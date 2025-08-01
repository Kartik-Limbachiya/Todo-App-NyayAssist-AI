"use client"

import { useDispatch, useSelector } from "react-redux"
import {
  setSearchQuery,
  setStatusFilter,
  setPriorityFilter,
  setSortBy,
  setSortOrder,
  toggleGroupByStatus,
} from "@/store/tasksSlice"
import { RootState } from "@/store/store"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export function SearchAndFilters() {
  const dispatch = useDispatch()
  const filters = useSelector((state: RootState) => state.tasks)

  return (
    <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Label htmlFor="search" className="sr-only">
            Search tasks
          </Label>
          <Input
            id="search"
            placeholder="🔍 Search tasks by title or description..."
            value={filters.searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />
        </div>

        <Button
          variant={filters.groupByStatus ? "default" : "outline"}
          onClick={() => dispatch(toggleGroupByStatus())}
          className="shrink-0"
        >
          📊 Group by Status
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label>Status Filter</Label>
          <Select value={filters.statusFilter} onValueChange={(value: any) => dispatch(setStatusFilter(value))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Status</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Priority Filter</Label>
          <Select value={filters.priorityFilter} onValueChange={(value: any) => dispatch(setPriorityFilter(value))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Priority</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Sort By</Label>
          <Select value={filters.sortBy} onValueChange={(value: any) => dispatch(setSortBy(value))}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt">Creation Time</SelectItem>
              <SelectItem value="dueDate">Due Date</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Sort Order</Label>
          <Button
            variant="outline"
            onClick={() => dispatch(setSortOrder(filters.sortOrder === "asc" ? "desc" : "asc"))}
            className="w-full justify-start"
          >
            ↕️ {filters.sortOrder === "asc" ? "Ascending" : "Descending"}
          </Button>
        </div>
      </div>
    </div>
  )
}