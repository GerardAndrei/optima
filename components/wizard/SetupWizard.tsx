"use client"

import { useState } from "react"
import { Sparkles, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAppStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export default function SetupWizard() {
  const [keyword, setKeyword] = useState("")
  const [loading, setLoading] = useState(false)
  const generateTasksFromKeyword = useAppStore((state) => state.generateTasksFromKeyword)
  const router = useRouter()

  const handleGenerate = () => {
    if (!keyword.trim()) return
    
    setLoading(true)
    setTimeout(() => {
      generateTasksFromKeyword(keyword)
      setLoading(false)
      router.push("/kanban")
    }, 1500)
  }

  const quickKeywords = ["ecommerce", "dashboard", "auth", "blog", "chat app"]

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-linear-to-br from-gray-900 via-purple-900/20 to-gray-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />
      </div>

      <Card className="w-full max-w-2xl relative z-10">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="flex justify-center">
            <div className="p-4 rounded-2xl bg-linear-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10">
              <Wand2 className="w-12 h-12 text-purple-400" />
            </div>
          </div>
          <CardTitle className="text-4xl">Welcome to OPTIMA</CardTitle>
          <CardDescription className="text-lg">
            Organized Platform for Task & Intelligent Management Analytics
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">
              What are you building?
            </label>
            <div className="relative">
              <Input
                placeholder="Enter a project keyword (e.g., ecommerce, dashboard, auth)"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
                className="pr-12"
              />
              <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 animate-pulse" />
            </div>
            <p className="text-xs text-gray-500">
              Our AI will generate smart task assignments based on your keyword
            </p>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-medium text-gray-300">
              Quick Start Templates
            </label>
            <div className="flex flex-wrap gap-2">
              {quickKeywords.map((kw) => (
                <button
                  key={kw}
                  onClick={() => setKeyword(kw)}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 hover:border-purple-500/50 hover:text-white transition-all duration-300"
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!keyword.trim() || loading}
            className="w-full h-14 text-lg"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating Tasks...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Generate Smart Tasks
              </span>
            )}
          </Button>

          <div className="pt-6 border-t border-white/10">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-1">
                <div className="text-2xl font-bold text-purple-400">6</div>
                <div className="text-xs text-gray-500">Team Members</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-pink-400">AI</div>
                <div className="text-xs text-gray-500">Smart Assignment</div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl font-bold text-blue-400">∞</div>
                <div className="text-xs text-gray-500">Possibilities</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
