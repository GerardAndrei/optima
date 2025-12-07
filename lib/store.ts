import { create } from 'zustand';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'Backlog' | 'To Do' | 'In Progress' | 'Completed';
  assignee: string;
  priority: 'Low' | 'Medium' | 'High';
  createdAt: Date;
}

export interface TeamMember {
  name: string;
  role: string;
  avatar: string;
}

interface AppState {
  tasks: Task[];
  wizardCompleted: boolean;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: Task['status']) => void;
  completeWizard: () => void;
  generateTasksFromKeyword: (keyword: string) => void;
}

const assignTaskByRules = (title: string, description: string): string => {
  const text = `${title} ${description}`.toLowerCase();
  
  if (text.includes('ui') || text.includes('design')) return 'Edrian';
  if (text.includes('api') || text.includes('backend')) return 'Jofether';
  if (text.includes('frontend')) return 'Jett';
  if (text.includes('test') || text.includes('qa')) {
    return Math.random() > 0.5 ? 'Jian' : 'Kristhian';
  }
  return 'Gerard';
};

const generateTasksFromKeyword = (keyword: string): Omit<Task, 'id' | 'createdAt'>[] => {
  const keywordLower = keyword.toLowerCase();
  const templates: Record<string, Omit<Task, 'id' | 'createdAt'>[]> = {
    'ecommerce': [
      { title: 'Design product listing UI', description: 'Create modern UI for product catalog', status: 'To Do', assignee: 'Edrian', priority: 'High' },
      { title: 'Build shopping cart API', description: 'Implement REST API for cart operations', status: 'To Do', assignee: 'Jofether', priority: 'High' },
      { title: 'Implement checkout frontend', description: 'Build checkout flow with validation', status: 'To Do', assignee: 'Jett', priority: 'Medium' },
      { title: 'Test payment integration', description: 'QA testing for payment gateway', status: 'To Do', assignee: 'Jian', priority: 'High' },
    ],
    'dashboard': [
      { title: 'Design analytics dashboard UI', description: 'Create clean dashboard layout', status: 'To Do', assignee: 'Edrian', priority: 'High' },
      { title: 'Build metrics API endpoint', description: 'API for fetching analytics data', status: 'To Do', assignee: 'Jofether', priority: 'Medium' },
      { title: 'Implement chart components', description: 'Add interactive charts to frontend', status: 'To Do', assignee: 'Jett', priority: 'Medium' },
      { title: 'Test dashboard performance', description: 'Load testing and optimization', status: 'To Do', assignee: 'Kristhian', priority: 'Low' },
    ],
    'auth': [
      { title: 'Design login UI', description: 'Create modern authentication interface', status: 'To Do', assignee: 'Edrian', priority: 'High' },
      { title: 'Build authentication API', description: 'JWT-based auth system', status: 'To Do', assignee: 'Jofether', priority: 'High' },
      { title: 'Implement auth frontend', description: 'Login, signup, password reset flows', status: 'To Do', assignee: 'Jett', priority: 'High' },
      { title: 'Security testing', description: 'Penetration testing for auth system', status: 'To Do', assignee: 'Kristhian', priority: 'High' },
    ],
  };

  // Find matching template or generate generic tasks
  for (const [key, tasks] of Object.entries(templates)) {
    if (keywordLower.includes(key)) {
      return tasks;
    }
  }

  // Generic fallback tasks
  return [
    { title: `Design ${keyword} UI components`, description: `Create UI mockups for ${keyword}`, status: 'To Do', assignee: 'Edrian', priority: 'Medium' },
    { title: `Build ${keyword} API`, description: `Implement backend services for ${keyword}`, status: 'To Do', assignee: 'Jofether', priority: 'Medium' },
    { title: `Implement ${keyword} frontend`, description: `Build frontend features for ${keyword}`, status: 'To Do', assignee: 'Jett', priority: 'Medium' },
    { title: `Test ${keyword} features`, description: `QA testing for ${keyword} functionality`, status: 'To Do', assignee: 'Jian', priority: 'Low' },
  ];
};

export const useAppStore = create<AppState>((set) => ({
  tasks: [],
  wizardCompleted: false,

  addTask: (task) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          ...task,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date(),
        },
      ],
    })),

  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  moveTask: (id, status) =>
    set((state) => {
      const taskExists = state.tasks.some((task) => task.id === id);
      if (!taskExists) return state;
      
      return {
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, status } : task
        ),
      };
    }),

  completeWizard: () =>
    set({ wizardCompleted: true }),

  generateTasksFromKeyword: (keyword) =>
    set((state) => {
      const newTasks = generateTasksFromKeyword(keyword).map((task) => ({
        ...task,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
      }));
      return {
        tasks: [...state.tasks, ...newTasks],
        wizardCompleted: true,
      };
    }),
}));
