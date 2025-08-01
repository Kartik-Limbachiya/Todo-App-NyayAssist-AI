"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import type { Task } from "@/types/task"

interface TaskFormTriggerProps {
  task?: Task
  trigger?: React.ReactNode
}

// We must wrap the trigger in React.forwardRef to fix the console error
export const TaskFormTrigger = React.forwardRef<
  HTMLButtonElement,
  TaskFormTriggerProps
>(({ task, trigger }, ref) => {
  if (trigger) {
    return React.cloneElement(trigger as React.ReactElement, { ref })
  }

  return (
    <Button ref={ref}>
      {task ? "Edit" : "+ Add Task"}
    </Button>
  )
})

TaskFormTrigger.displayName = "TaskFormTrigger"