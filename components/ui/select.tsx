"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SelectProps {
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  options: { label: string; value: string }[]
}

const Select = ({ value, onValueChange, placeholder, options }: SelectProps) => {
  const [open, setOpen] = React.useState(false)
  const dropdownRef = React.useRef<HTMLDivElement>(null)
  const selectedOption = options.find((opt) => opt.value === value)

  React.useEffect(() => {
    if (open && dropdownRef.current && value) {
      const selectedIndex = options.findIndex((opt) => opt.value === value)
      if (selectedIndex !== -1) {
        const selectedElement = dropdownRef.current.children[selectedIndex] as HTMLElement
        selectedElement?.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [open, value, options])

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-12 w-full items-center justify-between rounded-xl border border-white/8 glass-effect px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/60 transition-all duration-300 hover:border-white/12 focus:border-purple-500/30"
      >
        <span className={selectedOption ? "text-white" : "text-gray-500"}>
          {selectedOption?.label || placeholder}
        </span>
        <ChevronDown className="h-4 w-4 text-gray-400" />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />
          <div 
            ref={dropdownRef}
            className="absolute z-50 w-full mt-2 rounded-xl border border-white/12 bg-[#0a0a0f]/98 backdrop-blur-2xl shadow-2xl max-h-60 overflow-y-auto overflow-x-hidden"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onValueChange?.(option.value)
                  setOpen(false)
                }}
                className={cn(
                  "w-full px-4 py-3 text-left text-sm flex items-center justify-between transition-all duration-200 font-medium",
                  value === option.value
                    ? "bg-linear-to-r from-purple-500/20 to-pink-500/20 text-white"
                    : "text-gray-300 hover:bg-white/6 hover:text-white"
                )}
              >
                {option.label}
                {value === option.value && (
                  <Check className="h-4 w-4 text-purple-400" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export { Select }
