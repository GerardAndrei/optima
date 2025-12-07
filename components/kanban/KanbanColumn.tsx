"use client"

import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "@/lib/store"
import TaskCard from "./TaskCard"
import { cn } from "@/lib/utils"

interface KanbanColumnProps {
  status: Task["status"]
  tasks: Task[]
}

const statusColors = {
  Backlog: "from-gray-500/20 to-gray-600/20 border-gray-500/30",
  "To Do": "from-blue-500/20 to-blue-600/20 border-blue-500/30",
  "In Progress": "from-yellow-500/20 to-orange-500/20 border-yellow-500/30",
  Completed: "from-green-500/20 to-emerald-500/20 border-green-500/30",
}

export default function KanbanColumn({ status, tasks }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: status })

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "rounded-2xl border backdrop-blur-2xl p-5 transition-all duration-300 flex flex-col",
        "bg-linear-to-br shadow-xl",
        statusColors[status],
        isOver && "ring-2 ring-purple-500/60 scale-[1.03] glow-purple",
        tasks.length === 0 ? "min-h-[200px]" : "min-h-[300px] max-h-[calc(100vh-250px)]"
      )}
    >
      <div className="mb-5 flex items-center justify-between shrink-0">
        <h3 className="font-bold text-white text-xl tracking-tight">{status}</h3>
        <span className="px-3.5 py-1.5 rounded-xl glass-effect text-xs font-bold text-gray-300 tabular-nums shadow-lg">
          {tasks.length}
        </span>
      </div>

      <SortableContext
        items={tasks.map((t) => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4 overflow-y-auto overflow-x-hidden pr-1">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
          {tasks.length === 0 && (
            <div className="text-center py-16 text-gray-500 text-sm font-semibold">
              Drop tasks here
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  )
}
