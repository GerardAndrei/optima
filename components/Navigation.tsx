"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, KanbanSquare, BarChart3, Home } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/kanban", label: "Kanban", icon: KanbanSquare },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-white/8 bg-[#0a0a0f]/95 backdrop-blur-2xl sticky top-0 z-50 shadow-lg shadow-black/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-18">
          <Link href="/" className="flex items-center gap-3 group transition-all duration-300 hover:scale-105">
            <div className="relative p-2.5 rounded-xl glass-effect group-hover:glow-purple transition-all duration-300">
              <Image 
                src="/logo.svg" 
                alt="OPTIMA Logo" 
                width={28} 
                height={28}
                className="transition-transform duration-300 group-hover:rotate-12"
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold tracking-tighter leading-none">
                <span className="bg-gradient-to-r from-white via-purple-200 to-white bg-clip-text text-transparent">
                  OPTIMA
                </span>
              </h1>
              <p className="text-[10px] text-gray-500 font-medium tracking-wide uppercase">
                Task Intelligence
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300",
                    isActive
                      ? "glass-effect text-white glow-purple scale-105"
                      : "text-gray-400 hover:text-white hover:bg-white/4 hover:scale-105"
                  )}
                >
                  <Icon className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    isActive && "scale-110"
                  )} />
                  {item.label}
                  {isActive && (
                    <div className="absolute inset-0 rounded-xl bg-linear-to-r from-purple-500/10 to-pink-500/10 -z-10" />
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
