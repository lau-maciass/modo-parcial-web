"use client"

import { BookOpen, LayoutDashboard, Settings, GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"
import type { View, Subject } from "@/app/page"

interface SidebarProps {
  currentView: View
  onNavigate: () => void
  selectedSubject: Subject | null
}

export function Sidebar({ currentView, onNavigate, selectedSubject }: SidebarProps) {
  return (
    <aside className="hidden w-72 flex-col border-r border-border/50 bg-card lg:flex">
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-border/50 px-6 py-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
          <GraduationCap className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Modo Parcial
          </h1>
          <p className="text-xs text-muted-foreground">Simulador de estudio</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5 p-4">
        <button
          onClick={onNavigate}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
            currentView === "dashboard"
              ? "bg-primary/10 text-primary shadow-sm"
              : "text-muted-foreground hover:bg-secondary hover:text-foreground"
          )}
        >
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </button>
        
        {selectedSubject && (
          <div className="ml-2 mt-2 border-l-2 border-border/50 pl-4">
            <div
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium",
                currentView === "topics" || currentView === "evaluation" || currentView === "results"
                  ? "bg-primary/10 text-primary shadow-sm"
                  : "text-muted-foreground"
              )}
            >
              <BookOpen className="h-5 w-5" />
              <span className="truncate">{selectedSubject.name}</span>
            </div>
          </div>
        )}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-border/50 p-4">
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-secondary hover:text-foreground">
          <Settings className="h-5 w-5" />
          Configuración
        </button>
      </div>
    </aside>
  )
}
