"use client"

import { useState } from "react"
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent, closestCorners } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task, useAppStore } from "@/lib/store"
import KanbanColumn from "./KanbanColumn"
import TaskCard from "./TaskCard"
import AddTaskDialog from "./AddTaskDialog"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const columns: Task["status"][] = ["Backlog", "To Do", "In Progress", "Completed"]

export default function KanbanBoard() {
  const tasks = useAppStore((state) => state.tasks)
  const moveTask = useAppStore((state) => state.moveTask)
  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [showAddDialog, setShowAddDialog] = useState(false)

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id)
    if (task) setActiveTask(task)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    
    console.log('=== DRAG END ===')
    console.log('Active ID:', active.id)
    console.log('Over ID:', over?.id)
    console.log('All tasks:', tasks.map(t => ({ id: t.id, status: t.status, title: t.title })))
    
    if (!over) {
      setActiveTask(null)
      return
    }

    const taskId = active.id as string
    let newStatus: Task["status"] | undefined
    
    // Check if dropped on a column
    if (columns.includes(over.id as Task["status"])) {
      newStatus = over.id as Task["status"]
    } else {
      // Dropped on a task - find which column that task is in
      const targetTask = tasks.find((t) => t.id === over.id)
      if (targetTask) {
        newStatus = targetTask.status
      }
    }

    console.log('Determined new status:', newStatus)
    
    if (newStatus) {
      moveTask(taskId, newStatus)
      console.log('Task moved!')
    } else {
      console.log('Could not determine status - move cancelled')
    }

    setActiveTask(null)
  }

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden">
      <div className="px-6 py-8 min-h-full">
        <div className="mb-8 flex items-center justify-between shrink-0">
          <div className="animate-in">
            <h1 className="text-4xl font-black text-white tracking-tighter">
              Task Board
            </h1>
            <p className="text-gray-400 mt-3 text-base font-medium">
              Drag and drop tasks to update their status
            </p>
          </div>
          <Button onClick={() => setShowAddDialog(true)} className="shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>

      <DndContext
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 pb-8">
          {columns.map((status) => {
            const columnTasks = tasks.filter((task) => task.status === status)
            return (
              <KanbanColumn
                key={status}
                status={status}
                tasks={columnTasks}
              />
            )
          })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <div className="rotate-3 opacity-80">
              <TaskCard task={activeTask} isDragging />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <AddTaskDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
      />
      </div>
    </div>
  )
}
