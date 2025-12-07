"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Task, useAppStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, GripVertical, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { teamMembers } from "@/data/mockData"

interface TaskCardProps {
  task: Task
  isDragging?: boolean
}

const priorityColors = {
  Low: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  High: "bg-red-500/20 text-red-300 border-red-500/30",
}

export default function TaskCard({ task, isDragging }: TaskCardProps) {
  const deleteTask = useAppStore((state) => state.deleteTask)
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const member = teamMembers.find((m) => m.name === task.assignee)

  if (isDragging) {
    return (
      <Card className="cursor-grabbing shadow-2xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-bold">{task.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 mb-3">{task.description}</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div ref={setNodeRef} style={style}>
      <Card
        className={cn(
          "cursor-grab active:cursor-grabbing transition-all duration-300 hover:shadow-2xl hover:glow-purple hover:-translate-y-1",
          isSortableDragging && "opacity-50 scale-105"
        )}
      >
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-base font-bold tracking-tight flex-1 leading-snug">{task.title}</CardTitle>
            <div className="flex gap-1.5">
              <button
                {...attributes}
                {...listeners}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200 cursor-grab active:cursor-grabbing"
              >
                <GripVertical className="w-4 h-4" />
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-400 leading-relaxed">{task.description}</p>
          
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <User className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-xs">
                <div className="text-white font-bold">{task.assignee}</div>
                <div className="text-gray-500 font-medium">{member?.role}</div>
              </div>
            </div>
            
            <span
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold border shadow-lg",
                priorityColors[task.priority]
              )}
            >
              {task.priority}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
