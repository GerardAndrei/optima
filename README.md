# OPTIMA - Task Management Platform

**O**rganized **P**latform for **T**ask & **I**ntelligent **M**anagement **A**nalytics

A beautiful, modern task management system with AI-powered task generation, smart role-based assignment, drag-and-drop Kanban board, and GitHub analytics dashboard.

## ✨ Features

### 🧙‍♂️ AI Setup Wizard
- Enter a project keyword (e.g., "ecommerce", "dashboard", "auth")
- Automatically generates relevant tasks with smart assignments
- Quick-start templates for common project types

### 📋 Smart Task Assignment
Rule-based automatic assignment to team members:
- **Edrian** (UI/UX Designer) - Tasks containing "UI" or "design"
- **Jofether** (Backend) - Tasks containing "API" or "backend"
- **Jett** (Frontend) - Tasks containing "frontend"
- **Jian/Kristhian** (QA) - Tasks containing "test" or "qa"
- **Gerard** (Lead Dev) - Default for other tasks

### 🎯 Kanban Board
- Drag-and-drop task management with smooth animations
- Four columns: Backlog, To Do, In Progress, Completed
- Create, edit, and delete tasks with priority levels
- Real-time status updates with visual feedback

### 📊 Analytics Dashboard
- GitHub commit activity visualization
- Pull request status distribution
- Contributor statistics and rankings
- Code frequency analysis (additions vs deletions)
- Team performance metrics

### 🎨 Apple-Style Modern UI
- **Glassmorphism** - Blurred glass surfaces with translucency
- **Neon Glows** - Subtle purple/pink gradient accents
- **Micro-animations** - Smooth hover and drag interactions
- **Dark Mode** - Professional dark theme throughout
- **Responsive** - Works beautifully on all screen sizes

## 🚀 Tech Stack

- **Next.js 15** - App Router with React Server Components
- **TypeScript** - Full type safety
- **Tailwind CSS** - Utility-first styling
- **Zustand** - Lightweight state management
- **dnd-kit** - Modern drag-and-drop library
- **Recharts** - Beautiful chart visualizations
- **Lucide React** - Consistent icon system

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🏗️ Project Structure

```
optima/
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Setup Wizard page
│   ├── kanban/
│   │   └── page.tsx        # Kanban board page
│   └── analytics/
│       └── page.tsx        # Analytics dashboard page
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── card.tsx
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── dialog.tsx
│   │   └── select.tsx
│   ├── wizard/
│   │   └── SetupWizard.tsx
│   ├── kanban/
│   │   ├── KanbanBoard.tsx
│   │   ├── KanbanColumn.tsx
│   │   ├── TaskCard.tsx
│   │   └── AddTaskDialog.tsx
│   ├── dashboard/
│   │   └── AnalyticsDashboard.tsx
│   └── Navigation.tsx      # Main navigation bar
├── lib/
│   ├── store.ts            # Zustand store
│   └── utils.ts            # Utility functions
└── data/
    └── mockData.ts         # Static mock data
```

## 👥 Team Members

- **Gerard** - Lead Dev 👨‍💻
- **Jett** - Frontend ⚡
- **Jofether** - Backend 🔧
- **Kristhian** - Fullstack / QA Lead 🎯
- **Edrian** - UI/UX Designer 🎨
- **Jian** - QA Engineer 🔍

## 🎯 Usage Guide

### 1. Setup Wizard
- Start at the home page
- Enter a project keyword or select a quick-start template
- Click "Generate Smart Tasks" to create initial tasks

### 2. Kanban Board
- View tasks organized by status
- Drag cards between columns to update status
- Click the grip icon to drag tasks
- Use the "Add Task" button to create new tasks manually
- Delete tasks with the trash icon

### 3. Analytics Dashboard
- View commit activity trends
- Check PR status distribution
- Analyze contributor performance
- Monitor code frequency metrics
- Track team velocity and completion rates

## 🔒 Data & Privacy

- ✅ **100% Local** - All data stored in browser memory
- ✅ **No Backend** - No server or database required
- ✅ **No API Calls** - Completely offline-capable
- ✅ **Mock Data Only** - Uses hardcoded analytics data

## 🎨 Design Philosophy

Inspired by Apple's design language:
- **Minimalist** - Clean, uncluttered interfaces
- **Depth** - Layered glassmorphism effects
- **Motion** - Purposeful micro-animations
- **Clarity** - Strong visual hierarchy
- **Consistency** - Unified design system

## 🚧 Future Enhancements

### Short-term
- [ ] Local storage persistence
- [ ] Task filtering and search
- [ ] Custom status columns
- [ ] Task due dates and reminders
- [ ] Light/dark mode toggle
- [ ] Keyboard shortcuts

### Medium-term
- [ ] Task dependencies and blockers
- [ ] Subtasks and checklists
- [ ] File attachments
- [ ] Comments and mentions
- [ ] Activity timeline
- [ ] Export to CSV/JSON

### Long-term
- [ ] Real backend integration
- [ ] User authentication
- [ ] Team collaboration features
- [ ] Real-time updates (WebSocket)
- [ ] Advanced analytics and reporting
- [ ] Mobile apps (React Native)
- [ ] AI-powered task recommendations
- [ ] Integration with GitHub API
- [ ] Slack/Discord notifications

## 📄 License

MIT License - Feel free to use this project for learning or as a starting point for your own applications.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- dnd-kit for the drag-and-drop functionality
- Recharts for beautiful charts
- Tailwind CSS for the utility-first approach

---

**Built with ❤️ using fake data and modern web technologies**
