"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { analyticsData, metricsData } from "@/data/mockData"
import { TrendingUp, GitCommit, GitPullRequest, Users, Zap, Clock, User, Github, Star, GitFork, Eye } from "lucide-react"

export default function AnalyticsDashboard() {
  return (
    <div className="h-full overflow-y-auto px-6 py-8">
      <div className="space-y-8">
        <div className="animate-in">
          <h1 className="text-4xl font-black text-white tracking-tighter">
            Analytics Dashboard
          </h1>
          <p className="text-gray-400 mt-3 text-base font-medium">
            Track your team's progress and GitHub metrics
          </p>
        </div>

      {/* Repository Info Section */}
      <Card className="glass-effect border-purple-500/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-4 rounded-2xl bg-linear-to-br from-purple-500/20 to-pink-500/20">
                <Github className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <CardTitle className="text-2xl">company/frontend-app</CardTitle>
                <CardDescription className="text-base mt-1">Connected Repository</CardDescription>
              </div>
            </div>
            <div className="px-4 py-2 rounded-lg bg-green-500/10 border border-green-500/20">
              <span className="text-sm text-green-400 font-semibold">● Active</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-400">
                <Star className="w-4 h-4" />
                <span className="text-sm font-medium">Stars</span>
              </div>
              <p className="text-2xl font-bold text-white">1,234</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-400">
                <GitFork className="w-4 h-4" />
                <span className="text-sm font-medium">Forks</span>
              </div>
              <p className="text-2xl font-bold text-white">89</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-400">
                <Eye className="w-4 h-4" />
                <span className="text-sm font-medium">Watchers</span>
              </div>
              <p className="text-2xl font-bold text-white">456</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-gray-400">
                <GitPullRequest className="w-4 h-4" />
                <span className="text-sm font-medium">Open PRs</span>
              </div>
              <p className="text-2xl font-bold text-white">12</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="glass-effect hover:glow-purple transition-all duration-500 hover:-translate-y-1">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 font-semibold">Total Tasks</p>
                <p className="text-4xl font-black text-white mt-2">{metricsData.totalTasks}</p>
                <p className="text-xs text-green-400 mt-2 flex items-center gap-1 font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" />
                  +12% from last sprint
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-linear-to-br from-purple-500/20 to-purple-600/20 shadow-lg shadow-purple-500/20">
                <Zap className="w-8 h-8 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect hover:glow-purple transition-all duration-500 hover:-translate-y-1">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 font-semibold">Completed</p>
                <p className="text-4xl font-black text-white mt-2">{metricsData.completed}</p>
                <p className="text-xs text-green-400 mt-2 font-semibold">
                  {Math.round((metricsData.completed / metricsData.totalTasks) * 100)}% completion rate
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-linear-to-br from-green-500/20 to-green-600/20 shadow-lg shadow-green-500/20">
                <GitCommit className="w-8 h-8 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-effect hover:glow-purple transition-all duration-500 hover:-translate-y-1">
          <CardContent className="p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400 font-semibold">Team Velocity</p>
                <p className="text-4xl font-black text-white mt-2">{metricsData.teamVelocity}</p>
                <p className="text-xs text-blue-400 mt-2 font-semibold">tasks per week</p>
              </div>
              <div className="p-4 rounded-2xl bg-linear-to-br from-blue-500/20 to-blue-600/20 shadow-lg shadow-blue-500/20">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass-effect hover:border-purple-500/30 transition-all duration-500">
          <CardHeader>
            <CardTitle className="text-2xl">Commit Activity</CardTitle>
            <CardDescription className="text-base">Daily commits over the past week</CardDescription>
          </CardHeader>
          <CardContent className="pb-8">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.commitActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" opacity={0.3} />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(17, 24, 39, 0.95)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "12px",
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="commits"
                  stroke="#a855f7"
                  strokeWidth={3}
                  dot={{ fill: "#a855f7", r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-effect hover:border-pink-500/30 transition-all duration-500">
          <CardHeader>
            <CardTitle className="text-2xl">Pull Requests</CardTitle>
            <CardDescription className="text-base">PR status distribution</CardDescription>
          </CardHeader>
          <CardContent className="pb-8">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.pullRequests}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry: any) => `${entry.status} ${((entry.percent || 0) * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {analyticsData.pullRequests.map((entry, index) => {
                    const colors = ["#10b981", "#3b82f6", "#ef4444"]
                    return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  })}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(17, 24, 39, 0.95)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "12px",
                    backdropFilter: "blur(10px)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="glass-effect hover:border-blue-500/30 transition-all duration-500">
          <CardHeader>
            <CardTitle className="text-2xl">Contributor Stats</CardTitle>
            <CardDescription className="text-base">Top contributors by commits</CardDescription>
          </CardHeader>
          <CardContent className="pb-8">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.contributorStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" opacity={0.3} />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(17, 24, 39, 0.95)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "12px",
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Legend />
                <Bar dataKey="commits" fill="#a855f7" radius={[8, 8, 0, 0]} />
                <Bar dataKey="prs" fill="#ec4899" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-effect hover:border-green-500/30 transition-all duration-500">
          <CardHeader>
            <CardTitle className="text-2xl">Code Frequency</CardTitle>
            <CardDescription className="text-base">Lines added vs deleted</CardDescription>
          </CardHeader>
          <CardContent className="pb-8">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analyticsData.codeFrequency}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" opacity={0.3} />
                <XAxis dataKey="week" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(17, 24, 39, 0.95)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "12px",
                    backdropFilter: "blur(10px)",
                  }}
                />
                <Legend />
                <Bar dataKey="additions" fill="#10b981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="deletions" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Team Members */}
      <Card className="glass-effect hover:border-purple-500/30 transition-all duration-500">
        <CardHeader>
          <CardTitle className="text-2xl">Team Overview</CardTitle>
          <CardDescription className="text-base">Detailed contributor statistics</CardDescription>
        </CardHeader>
        <CardContent className="pb-6">
          <div className="space-y-4">
            {analyticsData.contributorStats.map((contributor) => (
              <div
                key={contributor.name}
                className="flex items-center justify-between p-5 rounded-xl glass-effect hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center shadow-lg shadow-purple-500/20">
                    <User className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-base">{contributor.name}</p>
                    <p className="text-sm text-gray-400 font-medium">
                      {contributor.commits} commits • {contributor.prs} PRs
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-400 font-bold">+{contributor.additions.toLocaleString()}</p>
                  <p className="text-sm text-red-400 font-bold">-{contributor.deletions.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
