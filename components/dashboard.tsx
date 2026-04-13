"use client"

import { useState } from "react"
import { Plus, BookOpen, TrendingUp, Target, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Subject } from "@/app/page"

interface DashboardProps {
  subjects: Subject[]
  onSelectSubject: (subject: Subject) => void
  onAddSubject: (name: string) => void
}

export function Dashboard({
  subjects,
  onSelectSubject,
  onAddSubject,
}: DashboardProps) {
  const [newSubjectName, setNewSubjectName] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleAddSubject = () => {
    if (newSubjectName.trim()) {
      onAddSubject(newSubjectName.trim())
      setNewSubjectName("")
      setDialogOpen(false)
    }
  }

  const totalProgress =
    subjects.length > 0
      ? Math.round(
          subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length
        )
      : 0

  const criticalTopics = subjects.reduce(
    (acc, s) => acc + s.topics.filter((t) => t.status === "critico").length,
    0
  )

  const dominatedTopics = subjects.reduce(
    (acc, s) => acc + s.topics.filter((t) => t.status === "dominado").length,
    0
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
          <span className="text-balance">Bienvenido a tu espacio de estudio</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Evalúa tu progreso y mejora tu preparación para los exámenes.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/50 bg-card shadow-sm transition-all duration-200 hover:shadow-md">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue">
              <TrendingUp className="icon-blue h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Progreso general
              </p>
              <p className="text-2xl font-bold text-foreground">{totalProgress}%</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card shadow-sm transition-all duration-200 hover:shadow-md">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange">
              <BookOpen className="icon-orange h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Materias activas
              </p>
              <p className="text-2xl font-bold text-foreground">{subjects.length}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card shadow-sm transition-all duration-200 hover:shadow-md">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink">
              <Target className="icon-pink h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Temas críticos
              </p>
              <p className="text-2xl font-bold text-foreground">{criticalTopics}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card shadow-sm transition-all duration-200 hover:shadow-md">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green">
              <Sparkles className="icon-green h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Temas dominados
              </p>
              <p className="text-2xl font-bold text-foreground">{dominatedTopics}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subjects Section */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Tus Materias</h2>
            <p className="text-sm text-muted-foreground">
              Selecciona una materia para ver los temas
            </p>
          </div>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 rounded-xl shadow-sm">
                <Plus className="h-4 w-4" />
                Agregar materia
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Nueva materia</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nombre de la materia</Label>
                  <Input
                    id="name"
                    placeholder="Ej: Química Orgánica"
                    value={newSubjectName}
                    onChange={(e) => setNewSubjectName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddSubject()}
                    className="rounded-xl"
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline" className="rounded-xl">
                    Cancelar
                  </Button>
                </DialogClose>
                <Button onClick={handleAddSubject} className="rounded-xl">
                  Crear materia
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Subject Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject, index) => {
            const colors = ["bg-blue", "bg-orange", "bg-green", "bg-pink", "bg-purple", "bg-cyan"];
            const iconColors = ["icon-blue", "icon-orange", "icon-green", "icon-pink", "icon-purple", "icon-cyan"];
            const colorClass = colors[index % colors.length];
            const iconColorClass = iconColors[index % iconColors.length];

            return (
            <Card
              key={subject.id}
              className="group cursor-pointer border-border/50 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              onClick={() => onSelectSubject(subject)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorClass} text-2xl`}>
                    <span className={iconColorClass}>{subject.icon}</span>
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold text-foreground">
                      {subject.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {subject.topics.length} temas
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progreso</span>
                    <span className="font-semibold text-foreground">
                      {subject.progress}%
                    </span>
                  </div>
                  <Progress value={subject.progress} className="h-2" />
                </div>

                {/* Topic status summary */}
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-status-success" />
                    <span className="text-muted-foreground">
                      {subject.topics.filter((t) => t.status === "dominado").length}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-status-warning" />
                    <span className="text-muted-foreground">
                      {subject.topics.filter((t) => t.status === "repasar").length}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-status-critical" />
                    <span className="text-muted-foreground">
                      {subject.topics.filter((t) => t.status === "critico").length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            );
          })}
        </div>

        {subjects.length === 0 && (
          <Card className="border-dashed border-border/50 bg-blue/20">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue">
                <BookOpen className="h-8 w-8 icon-blue" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">
                No tienes materias
              </h3>
              <p className="mb-6 text-center text-sm text-muted-foreground">
                Comienza agregando tu primera materia para empezar a estudiar.
              </p>
              <Button
                onClick={() => setDialogOpen(true)}
                className="gap-2 rounded-xl"
              >
                <Plus className="h-4 w-4" />
                Agregar primera materia
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
