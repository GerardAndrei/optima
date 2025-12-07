# OPTIMA - Complete Setup & Development Guide

## 📋 Table of Contents
1. [Quick Start](#quick-start)
2. [Project Overview](#project-overview)
3. [Folder Structure](#folder-structure)
4. [Component Architecture](#component-architecture)
5. [State Management](#state-management)
6. [Styling Guide](#styling-guide)
7. [Development Workflow](#development-workflow)
8. [Troubleshooting](#troubleshooting)

## 🚀 Quick Start

```bash
# Navigate to project directory
cd optima

# Install all dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📖 Project Overview

OPTIMA is a **fully mock** task management platform that demonstrates:
- Modern React/Next.js patterns
- State management with Zustand
- Drag-and-drop interactions
- Data visualization
- Glassmorphism UI design

**Important**: This project uses **ZERO** external APIs or databases. All data is hardcoded or generated in-memory.

## 📁 Folder Structure

```
optima/
│
├── app/                          # Next.js 15 App Router
│   ├── layout.tsx                # Root layout with navigation
│   ├── globals.css               # Global styles & animations
│   ├── page.tsx                  # Home page (Setup Wizard)
│   ├── kanban/
│   │   └── page.tsx              # Kanban board page
│   └── analytics/
│       └── page.tsx              # Analytics dashboard page
│
├── components/                   # React components
│   │
│   ├── ui/                       # Reusable UI primitives
│   │   ├── card.tsx              # Glassmorphic card component
│   │   ├── button.tsx            # Gradient button with variants
│   │   ├── input.tsx             # Styled input field
│   │   ├── textarea.tsx          # Multi-line input
│   │   ├── dialog.tsx            # Modal dialog
│   │   └── select.tsx            # Custom dropdown select
│   │
│   ├── wizard/
│   │   └── SetupWizard.tsx       # AI keyword → task generator
│   │
│   ├── kanban/
│   │   ├── KanbanBoard.tsx       # Main board with DndContext
│   │   ├── KanbanColumn.tsx      # Droppable column
│   │   ├── TaskCard.tsx          # Draggable task card
│   │   └── AddTaskDialog.tsx     # Task creation form
│   │
│   ├── dashboard/
│   │   └── AnalyticsDashboard.tsx # Charts and metrics
│   │
│   └── Navigation.tsx            # Top navigation bar
│
├── lib/
│   ├── store.ts                  # Zustand state management
│   └── utils.ts                  # Utility functions (cn helper)
│
├── data/
│   └── mockData.ts               # Static analytics data
│
└── package.json                  # Dependencies and scripts
```

## 🏗️ Component Architecture

### UI Components (`components/ui/`)

**Glassmorphism Pattern:**
```tsx
// Card component with glass effect
className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl"
```

**Glow Effects:**
```tsx
// Hover glow on cards
hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]
```

**Gradient Text:**
```tsx
// Title gradient
className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
```

### Setup Wizard

**Location:** `components/wizard/SetupWizard.tsx`

**Functionality:**
1. User enters a keyword (e.g., "ecommerce")
2. Component calls `generateTasksFromKeyword(keyword)` from Zustand store
3. Store matches keyword to templates or generates generic tasks
4. Tasks are assigned based on content rules
5. Router navigates to `/kanban`

**Key Features:**
- Quick-start template buttons
- Animated loading state
- Metrics preview

### Kanban Board

**Location:** `components/kanban/`

**Architecture:**
```
KanbanBoard
  └─ DndContext (from @dnd-kit/core)
      └─ KanbanColumn (x4: Backlog, To Do, In Progress, Completed)
          └─ SortableContext
              └─ TaskCard (draggable)
```

**Drag-and-Drop Flow:**
1. User drags a `TaskCard`
2. `handleDragStart` captures the task
3. `DragOverlay` shows visual feedback
4. User drops on a `KanbanColumn`
5. `handleDragEnd` calls `moveTask(id, newStatus)`
6. Zustand updates state → UI re-renders

**Task Operations:**
- **Create**: `AddTaskDialog` → `addTask()`
- **Update**: `moveTask(id, status)`
- **Delete**: `deleteTask(id)`

### Analytics Dashboard

**Location:** `components/dashboard/AnalyticsDashboard.tsx`

**Charts:**
- **LineChart**: Commit activity over time
- **PieChart**: PR status distribution
- **BarChart**: Contributor stats, Code frequency

**Data Source:** `data/mockData.ts` (100% static)

## 🗄️ State Management

### Zustand Store (`lib/store.ts`)

**State Shape:**
```typescript
{
  tasks: Task[],
  wizardCompleted: boolean,
  addTask: (task) => void,
  updateTask: (id, updates) => void,
  deleteTask: (id) => void,
  moveTask: (id, status) => void,
  generateTasksFromKeyword: (keyword) => void,
}
```

**Task Assignment Rules:**
```typescript
const assignTaskByRules = (title: string, description: string): string => {
  const text = `${title} ${description}`.toLowerCase();
  
  if (text.includes('ui') || text.includes('design')) return 'Edrian';
  if (text.includes('api') || text.includes('backend')) return 'Jofether';
  if (text.includes('frontend')) return 'Jett';
  if (text.includes('test') || text.includes('qa')) return Math.random() > 0.5 ? 'Jian' : 'Kristhian';
  return 'Gerard';
};
```

**Usage in Components:**
```tsx
import { useAppStore } from '@/lib/store';

const tasks = useAppStore((state) => state.tasks);
const addTask = useAppStore((state) => state.addTask);
```

## 🎨 Styling Guide

### Color Palette

**Background:**
- Primary: `bg-gray-950` (#030712)
- Cards: `bg-white/5` with `backdrop-blur-xl`
- Borders: `border-white/10`

**Accents:**
- Purple: `#a855f7` (primary)
- Pink: `#ec4899` (secondary)
- Gradients: `from-purple-500 to-pink-500`

**Text:**
- Primary: `text-white`
- Secondary: `text-gray-400`
- Muted: `text-gray-500`

### Glassmorphism Recipe

```tsx
<div className="
  rounded-2xl                    // Rounded corners
  border border-white/10         // Subtle border
  bg-white/5                     // Semi-transparent background
  backdrop-blur-xl               // Blur effect
  shadow-2xl                     // Depth shadow
  hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]  // Neon glow
  hover:scale-105                // Lift on hover
  transition-all duration-300    // Smooth animation
" />
```

### Animation Classes

**Custom Animations (globals.css):**
```css
@keyframes enter {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes zoom-in {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
```

**Usage:**
```tsx
className="animate-in fade-in-0 zoom-in-95"
```

## 🔧 Development Workflow

### Adding a New Component

1. Create component file:
```bash
components/
  └── myfeature/
      └── MyComponent.tsx
```

2. Use UI primitives:
```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
```

3. Connect to Zustand (if needed):
```tsx
import { useAppStore } from '@/lib/store';

const MyComponent = () => {
  const tasks = useAppStore((state) => state.tasks);
  const addTask = useAppStore((state) => state.addTask);
  // ...
};
```

4. Add page route:
```tsx
// app/myfeature/page.tsx
import MyComponent from '@/components/myfeature/MyComponent';

export default function MyFeaturePage() {
  return <MyComponent />;
}
```

5. Update navigation:
```tsx
// components/Navigation.tsx
const navItems = [
  // ... existing items
  { href: '/myfeature', label: 'My Feature', icon: SomeIcon },
];
```

### Extending Task Properties

**1. Update type in `lib/store.ts`:**
```typescript
export interface Task {
  // ... existing properties
  dueDate?: Date;
  tags?: string[];
}
```

**2. Update UI in `TaskCard.tsx`:**
```tsx
{task.dueDate && (
  <span className="text-xs text-gray-400">
    Due: {task.dueDate.toLocaleDateString()}
  </span>
)}
```

**3. Update form in `AddTaskDialog.tsx`:**
```tsx
<Input
  type="date"
  onChange={(e) => setFormData({ ...formData, dueDate: new Date(e.target.value) })}
/>
```

## 🐛 Troubleshooting

### Common Issues

**1. "Module not found" errors**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**2. Drag-and-drop not working**
- Ensure `@dnd-kit` packages are installed
- Check that `id` props are unique
- Verify `DndContext` wraps all draggable elements

**3. Styles not applying**
```bash
# Restart dev server
# Tailwind needs to rebuild
npm run dev
```

**4. State not updating**
- Check Zustand store selector: `useAppStore((state) => state.something)`
- Verify mutation functions are called correctly
- Use React DevTools to inspect state

### Development Tips

**Hot Reload:**
- Next.js automatically reloads on file changes
- If stuck, restart with `npm run dev`

**Type Checking:**
```bash
# Run TypeScript compiler
npx tsc --noEmit
```

**Linting:**
```bash
npm run lint
```

## 🎯 Key Concepts

### Why Zustand?
- Lightweight (3kb)
- No boilerplate
- No Context API complexity
- Simple hook-based API

### Why dnd-kit?
- Modern, accessible
- Better performance than react-beautiful-dnd
- Framework-agnostic
- Supports complex layouts

### Why No Backend?
This is a **mock prototype** to demonstrate:
- Frontend architecture
- State management patterns
- UI/UX interactions
- Component composition

For production, you'd add:
- REST/GraphQL API
- Database (PostgreSQL, MongoDB)
- Authentication (NextAuth, Auth0)
- Real-time updates (WebSocket, Pusher)

## 📚 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Zustand Guide](https://docs.pmnd.rs/zustand)
- [dnd-kit Docs](https://docs.dndkit.com/)
- [Recharts Examples](https://recharts.org/en-US/examples)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Happy Coding! 🚀**

For questions or improvements, check the README.md or explore the codebase. Everything is well-commented and organized for easy understanding.
