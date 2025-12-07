"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowLeft, Sparkles, Users, Briefcase, Loader2, Github, Check, GitBranch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select } from "@/components/ui/select"
import { useAppStore } from "@/lib/store"

const AVAILABLE_ROLES = [
  { label: "Frontend Developer", value: "Frontend" },
  { label: "Backend Developer", value: "Backend" },
  { label: "Full Stack Developer", value: "Fullstack" },
  { label: "UI/UX Designer", value: "Designer" },
  { label: "QA Engineer", value: "QA" },
  { label: "DevOps Engineer", value: "DevOps" },
  { label: "Product Manager", value: "Product" },
  { label: "Lead Developer", value: "Lead" },
]

const mockRepositories = [
  { id: 1, name: "frontend-app", fullName: "company/frontend-app", language: "TypeScript", branch: "main" },
  { id: 2, name: "backend-api", fullName: "company/backend-api", language: "Python", branch: "main" },
  { id: 3, name: "mobile-app", fullName: "company/mobile-app", language: "React Native", branch: "develop" },
  { id: 4, name: "design-system", fullName: "company/design-system", language: "TypeScript", branch: "main" },
]

interface TeamMember {
  name: string
  role: string
}

export default function EnhancedSetupWizard() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [githubConnecting, setGithubConnecting] = useState(false)
  const [githubConnected, setGithubConnected] = useState(false)
  const [selectedRepo, setSelectedRepo] = useState("")
  const router = useRouter()
  const generateTasksFromKeyword = useAppStore((state) => state.generateTasksFromKeyword)

  // Form state
  const [projectName, setProjectName] = useState("")
  const [projectKeyword, setProjectKeyword] = useState("")
  const [teamSize, setTeamSize] = useState("4")
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { name: "", role: "Frontend" },
    { name: "", role: "Backend" },
    { name: "", role: "Designer" },
    { name: "", role: "QA" },
  ])

  const quickKeywords = ["ecommerce", "dashboard", "auth", "blog", "chat app"]

  const handleNext = () => {
    if (step === 1 && projectName && projectKeyword) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else if (step === 3) {
      handleFinish()
    }
  }

  const handleConnectRepo = (repoName: string) => {
    setSelectedRepo(repoName)
    setGithubConnecting(true)
    setTimeout(() => {
      setGithubConnecting(false)
      setGithubConnected(true)
    }, 1500)
  }

  const handleSkipGithub = () => {
    handleFinish()
  }

  const handleFinish = () => {
    setLoading(true)
    
    setTimeout(() => {
      generateTasksFromKeyword(projectKeyword)
      router.push("/kanban")
    }, 2000)
  }

  const updateTeamSize = (size: string) => {
    setTeamSize(size)
    const sizeNum = parseInt(size)
    const newMembers = Array.from({ length: sizeNum }, (_, i) => 
      teamMembers[i] || { name: "", role: "Frontend" }
    )
    setTeamMembers(newMembers)
  }

  const updateMember = (index: number, field: 'name' | 'role', value: string) => {
    const updated = [...teamMembers]
    updated[index] = { ...updated[index], [field]: value }
    setTeamMembers(updated)
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center px-6">
        <Card className="w-full max-w-md">
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
            </div>
            <h3 className="text-2xl font-semibold mb-3 text-white">Setting up your workspace</h3>
            <p className="text-gray-400">
              Generating tasks and configuring your team...
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto flex items-center justify-center py-12 px-6">
      <Card className="w-full max-w-4xl">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 w-16 rounded-full transition-colors ${
                    s <= step ? 'bg-purple-500' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-400">Step {step} of 3</span>
          </div>
          
          <CardTitle className="text-3xl tracking-tight">
            {step === 1 ? "Project Details" : step === 2 ? "Team Configuration" : "GitHub Integration"}
          </CardTitle>
          <CardDescription className="text-base mt-2">
            {step === 1 
              ? "Tell us about your project to generate relevant tasks" 
              : step === 2
              ? "Configure your team members and their roles"
              : "Connect your GitHub repository for advanced analytics"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {step === 1 && (
            <>
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300">
                  Project Name
                </label>
                <div className="relative">
                  <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="e.g., Team Management Platform"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="pl-12"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300">
                  Project Type / Keyword
                </label>
                <div className="relative">
                  <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
                  <Input
                    placeholder="e.g., ecommerce, dashboard, auth"
                    value={projectKeyword}
                    onChange={(e) => setProjectKeyword(e.target.value)}
                    className="pl-12"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  This helps us generate relevant tasks for your project
                </p>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300">
                  Quick Templates
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickKeywords.map((kw) => (
                    <button
                      key={kw}
                      onClick={() => setProjectKeyword(kw)}
                      className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                        projectKeyword === kw
                          ? 'bg-purple-500/20 border-purple-500/50 text-white'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
                      } border`}
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="space-y-3">
                <label className="text-sm font-medium text-gray-300">
                  Team Size
                </label>
                <Select
                  value={teamSize}
                  onValueChange={updateTeamSize}
                  options={[
                    { label: "2 members", value: "2" },
                    { label: "3 members", value: "3" },
                    { label: "4 members", value: "4" },
                    { label: "5 members", value: "5" },
                    { label: "6 members", value: "6" },
                    { label: "8 members", value: "8" },
                  ]}
                  placeholder="Select team size"
                />
              </div>

              <div className="space-y-4">
                <label className="text-sm font-medium text-gray-300 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Team Members
                </label>
                <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2">
                  {teamMembers.map((member, index) => (
                    <div key={index} className="space-y-3 p-4 rounded-lg bg-white/5 border border-white/10">
                      <div className="space-y-2">
                        <label className="text-xs text-gray-400">Name</label>
                        <Input
                          placeholder={`Member ${index + 1}`}
                          value={member.name}
                          onChange={(e) => updateMember(index, 'name', e.target.value)}
                          className="h-10"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-gray-400">Role</label>
                        <Select
                          value={member.role}
                          onValueChange={(value) => updateMember(index, 'role', value)}
                          options={AVAILABLE_ROLES}
                          placeholder="Select role"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              {!githubConnected && !githubConnecting && !selectedRepo ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-6">
                  <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                    <Github className="w-10 h-10 text-purple-400" />
                  </div>
                  <div className="text-center space-y-2">
                    <p className="text-xl text-white font-medium">@github_user</p>
                    <p className="text-sm text-gray-500">
                      Connect your GitHub account for advanced analytics
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setGithubConnecting(true)
                      setTimeout(() => {
                        setGithubConnecting(false)
                        setSelectedRepo('selecting')
                      }, 1500)
                    }}
                    className="gap-2"
                  >
                    <Github className="w-4 h-4" />
                    Connect GitHub
                  </Button>
                </div>
              ) : githubConnecting ? (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <Loader2 className="w-12 h-12 animate-spin text-purple-400" />
                  <p className="text-gray-400">Connecting to GitHub...</p>
                </div>
              ) : !githubConnected ? (
                <div className="space-y-6">
                  <div className="text-center space-y-2 py-4">
                    <Github className="w-12 h-12 mx-auto text-purple-400" />
                    <p className="text-gray-300 text-lg">Select a Repository</p>
                    <p className="text-sm text-gray-500">
                      Choose a repository to connect for analytics and insights
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                    {mockRepositories.map((repo) => (
                      <button
                        key={repo.name}
                        onClick={() => handleConnectRepo(repo.name)}
                        className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-200 text-left group"
                      >
                        <div className="flex items-start gap-3">
                          <Github className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors mt-0.5" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-white truncate">{repo.name}</p>
                            <p className="text-xs text-gray-500 mt-1">{repo.language}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <GitBranch className="w-3 h-3 text-gray-600" />
                              <p className="text-xs text-gray-600">{repo.branch}</p>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-8 h-8 text-green-400" />
                  </div>
                  <p className="text-xl text-white font-medium">Successfully Connected!</p>
                  <p className="text-gray-400">
                    Repository: <span className="text-white font-medium">{selectedRepo}</span>
                  </p>
                </div>
              )}
            </>
          )}

          <div className="flex gap-3 pt-4">
            {step > 1 && (
              <Button
                variant="secondary"
                onClick={() => setStep(step - 1)}
                className="gap-2"
                disabled={githubConnecting}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            )}
            
            <Button
              onClick={step === 3 && githubConnected ? handleFinish : handleNext}
              disabled={(step === 1 && (!projectName || !projectKeyword)) || githubConnecting}
              className="flex-1 gap-2"
            >
              {step === 3 && githubConnected ? (
                <>
                  Complete Setup
                  <Sparkles className="w-4 h-4" />
                </>
              ) : step === 3 ? (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
          
          {step === 3 && !githubConnected && (
            <div className="text-center pt-3">
              <button
                onClick={handleSkipGithub}
                disabled={githubConnecting}
                className="text-sm text-gray-500 hover:text-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Skip for now
              </button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
