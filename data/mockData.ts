import { TeamMember } from '@/lib/store';

export const teamMembers: TeamMember[] = [
  { name: 'Gerard', role: 'Lead Dev', avatar: 'GD' },
  { name: 'Jett', role: 'Frontend', avatar: 'JT' },
  { name: 'Jofether', role: 'Backend', avatar: 'JF' },
  { name: 'Kristhian', role: 'Fullstack / QA Lead', avatar: 'KR' },
  { name: 'Edrian', role: 'UI/UX Designer', avatar: 'ED' },
  { name: 'Jian', role: 'QA Engineer', avatar: 'JN' },
];

export const analyticsData = {
  commitActivity: [
    { date: '2025-11-27', commits: 12, name: 'Week 1' },
    { date: '2025-11-28', commits: 18, name: 'Week 1' },
    { date: '2025-11-29', commits: 15, name: 'Week 2' },
    { date: '2025-11-30', commits: 22, name: 'Week 2' },
    { date: '2025-12-01', commits: 28, name: 'Week 3' },
    { date: '2025-12-02', commits: 25, name: 'Week 3' },
    { date: '2025-12-03', commits: 31, name: 'Week 4' },
  ],
  
  pullRequests: [
    { status: 'Merged', count: 45 },
    { status: 'Open', count: 8 },
    { status: 'Closed', count: 3 },
  ],
  
  contributorStats: [
    { name: 'Gerard', commits: 89, prs: 23, additions: 12450, deletions: 5230 },
    { name: 'Jett', commits: 67, prs: 18, additions: 9870, deletions: 3210 },
    { name: 'Jofether', commits: 71, prs: 20, additions: 11230, deletions: 4560 },
    { name: 'Kristhian', commits: 54, prs: 15, additions: 7890, deletions: 2980 },
    { name: 'Edrian', commits: 42, prs: 11, additions: 5670, deletions: 1890 },
    { name: 'Jian', commits: 38, prs: 9, additions: 4230, deletions: 1560 },
  ],
  
  codeFrequency: [
    { week: 'Week 1', additions: 3400, deletions: 1200 },
    { week: 'Week 2', additions: 4200, deletions: 1800 },
    { week: 'Week 3', additions: 5100, deletions: 2100 },
    { week: 'Week 4', additions: 3800, deletions: 1600 },
  ],
  
  languageDistribution: [
    { name: 'TypeScript', value: 45, color: '#3178c6' },
    { name: 'JavaScript', value: 25, color: '#f7df1e' },
    { name: 'CSS', value: 15, color: '#264de4' },
    { name: 'HTML', value: 10, color: '#e34c26' },
    { name: 'Other', value: 5, color: '#6b7280' },
  ],
};

export const metricsData = {
  totalTasks: 48,
  completed: 32,
  inProgress: 11,
  backlog: 5,
  teamVelocity: 8.5,
  avgCompletionTime: '2.3 days',
  burndownRate: 92,
};
