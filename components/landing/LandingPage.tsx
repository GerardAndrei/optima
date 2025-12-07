"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, BarChart3, Users, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function LandingPage() {
  return (
    <div className="h-full overflow-y-auto">
      {/* Hero Section */}
      <section className="relative pt-24 pb-36 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-10 animate-in">
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-effect glow-purple mb-10 transition-all duration-300 hover:scale-105">
              <Zap className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-gray-300 font-semibold">AI-Powered Task Intelligence</span>
            </div>
          </div>
          
          <h1 className="text-7xl font-black mb-8 leading-[1.1] tracking-tighter slide-up">
            <span className="bg-linear-to-r from-white via-gray-100 to-white bg-clip-text text-transparent">
              Organize Your Team
            </span>
            <br />
            <span className="gradient-text">
              With Intelligence
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-14 max-w-2xl mx-auto leading-relaxed font-medium fade-in-0">
            OPTIMA uses smart automation to assign tasks, track progress, and visualize your team's performance—all in one beautiful interface.
          </p>
          
          <div className="flex items-center justify-center gap-5 fade-in-0">
            <Link href="/setup">
              <Button className="h-16 px-10 text-base gap-3 shadow-2xl shadow-purple-500/20 hover:shadow-purple-500/30 transition-all duration-300">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link href="/analytics">
              <Button variant="secondary" className="h-16 px-10 text-base">
                View Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6 text-white tracking-tight">
              Everything you need to manage tasks
            </h2>
            <p className="text-gray-400 text-xl font-medium">
              Powerful features designed for modern teams
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-white/8 hover:border-purple-500/30 transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/10 flex items-center justify-center mb-8 shadow-lg shadow-purple-500/20">
                  <Zap className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white tracking-tight">Smart Assignment</h3>
                <p className="text-gray-400 leading-relaxed text-base">
                  AI automatically assigns tasks to team members based on their roles and expertise.
                </p>
              </CardContent>
            </Card>

            <Card className="border-white/8 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 flex items-center justify-center mb-8 shadow-lg shadow-blue-500/20">
                  <CheckCircle2 className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white tracking-tight">Kanban Board</h3>
                <p className="text-gray-400 leading-relaxed text-base">
                  Drag-and-drop interface to manage tasks across different stages effortlessly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-white/8 hover:border-pink-500/30 transition-all duration-500 hover:-translate-y-2">
              <CardContent className="p-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500/20 to-pink-600/10 flex items-center justify-center mb-8 shadow-lg shadow-pink-500/20">
                  <BarChart3 className="w-8 h-8 text-pink-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white tracking-tight">Analytics Dashboard</h3>
                <p className="text-gray-400 leading-relaxed text-base">
                  Track team performance with beautiful charts and real-time metrics.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Card className="border-white/8 glass-effect glow-purple hover:glow-pink transition-all duration-700">
            <CardContent className="p-14">
              <div className="grid grid-cols-3 gap-12 text-center">
                <div className="transition-transform duration-300 hover:scale-110">
                  <div className="text-5xl font-black mb-3 gradient-text">100%</div>
                  <div className="text-gray-400 font-semibold tracking-wide">Local & Private</div>
                </div>
                <div className="transition-transform duration-300 hover:scale-110">
                  <div className="text-5xl font-black mb-3 gradient-text">0ms</div>
                  <div className="text-gray-400 font-semibold tracking-wide">API Latency</div>
                </div>
                <div className="transition-transform duration-300 hover:scale-110">
                  <div className="text-5xl font-black mb-3 gradient-text">∞</div>
                  <div className="text-gray-400 font-semibold tracking-wide">Possibilities</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-5xl font-black mb-8 text-white tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-xl text-gray-400 mb-12 font-medium">
            Set up your team in less than 2 minutes
          </p>
          <Link href="/setup">
            <Button className="h-16 px-10 text-base gap-3 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/40 transition-all duration-300">
              Start Free Setup
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
