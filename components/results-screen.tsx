"use client"

import { Trophy, Clock, BookOpen, ArrowLeft, RotateCcw, Home, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { Subject, Topic } from "@/app/page"

interface ResultsScreenProps {
  results: {
    correct: number
    total: number
    topic: Topic
  }
  subject: Subject
  onBackToTopics: () => void
  onBackToDashboard: () => void
}

interface StudyPlanItem {
  name: string
  duration: string
  priority: "high" | "medium" | "low"
}

export function ResultsScreen({
  results,
  subject,
  onBackToTopics,
  onBackToDashboard,
}: ResultsScreenProps) {
  const percentage = Math.round((results.correct / results.total) * 100)
  
  const getPerformanceLabel = () => {
    if (percentage >= 80) return { text: "¡Excelente!", color: "icon-green" }
    if (percentage >= 50) return { text: "Buen trabajo", color: "icon-orange" }
    return { text: "Necesitas practicar", color: "icon-pink" }
  }

  const performance = getPerformanceLabel()

  // Generate study plan based on subject topics
  const studyPlan: StudyPlanItem[] = subject.topics
    .filter((t) => t.status !== "dominado")
    .sort((a, b) => a.progress - b.progress)
    .slice(0, 4)
    .map((t) => ({
      name: t.status === "critico" ? `Practicar ${t.name}` : `Repasar ${t.name}`,
      duration: t.status === "critico" ? "40 min" : "20 min",
      priority: t.status === "critico" ? "high" : "medium",
    }))

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <Button
          variant="ghost"
          onClick={onBackToTopics}
          className="-ml-2 gap-2 rounded-xl text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a temas
        </Button>

        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            Resultados de la evaluación
          </h1>
          <p className="mt-2 text-muted-foreground">
            {results.topic.name} · {subject.name}
          </p>
        </div>
      </div>

      {/* Score Card */}
      <Card className="overflow-hidden border-border/50 bg-card shadow-lg">
        <div
          className={cn(
            "p-8 text-center",
            percentage >= 80 && "bg-green/20",
            percentage >= 50 && percentage < 80 && "bg-orange/20",
            percentage < 50 && "bg-pink/20"
          )}
        >
          <div
            className={cn(
              "mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl",
              percentage >= 80 && "bg-green/30",
              percentage >= 50 && percentage < 80 && "bg-orange/30",
              percentage < 50 && "bg-pink/30"
            )}
          >
            <Trophy
              className={cn(
                "h-10 w-10",
                percentage >= 80 && "icon-green",
                percentage >= 50 && percentage < 80 && "icon-orange",
                percentage < 50 && "icon-pink"
              )}
            />
          </div>
          <p className={cn("text-lg font-semibold", performance.color)}>
            {performance.text}
          </p>
          <p className="mt-2 text-5xl font-bold text-foreground">{percentage}%</p>
          <p className="mt-2 text-muted-foreground">
            {results.correct} de {results.total} respuestas correctas
          </p>
        </div>

        <CardContent className="p-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progreso del tema</span>
              <span className="font-semibold text-foreground">{percentage}%</span>
            </div>
            <Progress value={percentage} className="h-3" />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-border/50 pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold icon-green">{results.correct}</p>
              <p className="text-xs text-muted-foreground">Correctas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold icon-pink">
                {results.total - results.correct}
              </p>
              <p className="text-xs text-muted-foreground">Incorrectas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground">{results.total}</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Study Plan */}
      {studyPlan.length > 0 && (
        <Card className="border-border/50 bg-card shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple/20">
                <Sparkles className="icon-purple h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg">Plan de estudio sugerido</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Basado en tu rendimiento actual
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {studyPlan.map((item, index) => (
              <div
                key={index}
                className={cn(
                  "flex items-center gap-4 rounded-xl p-4",
                  item.priority === "high" && "bg-pink/20",
                  item.priority === "medium" && "bg-orange/20",
                  item.priority === "low" && "bg-green/20"
                )}
              >
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg",
                    item.priority === "high" && "bg-pink",
                    item.priority === "medium" && "bg-orange",
                    item.priority === "low" && "bg-green"
                  )}
                >
                  <BookOpen
                    className={cn(
                      "h-5 w-5",
                      item.priority === "high" && "icon-pink",
                      item.priority === "medium" && "icon-orange",
                      item.priority === "low" && "icon-green"
                    )}
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.priority === "high"
                      ? "Prioridad alta"
                      : item.priority === "medium"
                      ? "Prioridad media"
                      : "Prioridad baja"}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.duration}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button
          variant="outline"
          onClick={onBackToTopics}
          className="gap-2 rounded-xl"
          size="lg"
        >
          <RotateCcw className="h-4 w-4" />
          Evaluar otro tema
        </Button>
        <Button
          onClick={onBackToDashboard}
          className="gap-2 rounded-xl"
          size="lg"
        >
          <Home className="h-4 w-4" />
          Volver al dashboard
        </Button>
      </div>
    </div>
  )
}
