"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select } from "@/components/ui/select"
import { useAppStore, Task } from "@/lib/store"
import { teamMembers } from "@/data/mockData"

interface AddTaskDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const statusOptions = [
  { label: "Backlog", value: "Backlog" },
  { label: "To Do", value: "To Do" },
  { label: "In Progress", value: "In Progress" },
  { label: "Completed", value: "Completed" },
]

const priorityOptions = [
  { label: "Low", value: "Low" },
  { label: "Medium", value: "Medium" },
  { label: "High", value: "High" },
]

export default function AddTaskDialog({ open, onOpenChange }: AddTaskDialogProps) {
  const addTask = useAppStore((state) => state.addTask)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "To Do" as Task["status"],
    assignee: "Gerard",
    priority: "Medium" as Task["priority"],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    addTask(formData)
    setFormData({
      title: "",
      description: "",
      status: "To Do",
      assignee: "Gerard",
      priority: "Medium",
    })
    onOpenChange(false)
  }

  const memberOptions = teamMembers.map((m) => ({
    label: `${m.name} - ${m.role}`,
    value: m.name,
  }))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>
            Add a new task to your project board
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Title</label>
            <Input
              placeholder="Task title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Description</label>
            <Textarea
              placeholder="Task description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Status</label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as Task["status"] })}
                options={statusOptions}
                placeholder="Select status"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Priority</label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as Task["priority"] })}
                options={priorityOptions}
                placeholder="Select priority"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Assignee</label>
            <Select
              value={formData.assignee}
              onValueChange={(value) => setFormData({ ...formData, assignee: value })}
              options={memberOptions}
              placeholder="Select assignee"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1">
              Create Task
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
