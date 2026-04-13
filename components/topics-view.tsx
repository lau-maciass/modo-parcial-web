"use client"

import { ArrowLeft, Play, CheckCircle2, AlertCircle, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Subject, Topic } from "@/app/page"

interface TopicsViewProps {
  subject: Subject
  onBack: () => void
  onStartEvaluation: (topic: Topic) => void
}

const statusConfig = {
  dominado: {
    label: "Dominado",
    icon: CheckCircle2,
    className: "bg-status-success/10 text-status-success border-status-success/20",
    progressClass: "bg-status-success",
  },
  repasar: {
    label: "Repasar",
    icon: AlertCircle,
    className: "bg-status-warning/10 text-status-warning border-status-warning/20",
    progressClass: "bg-status-warning",
  },
  critico: {
    label: "Crítico",
    icon: XCircle,
    className: "bg-status-critical/10 text-status-critical border-status-critical/20",
    progressClass: "bg-status-critical",
  },
}

export function TopicsView({ subject, onBack, onStartEvaluation }: TopicsViewProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <Button
          variant="ghost"
          onClick={onBack}
          className="-ml-2 gap-2 rounded-xl text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al dashboard
        </Button>

        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue to-cyan text-3xl shadow-sm text-white">
            {subject.icon}
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {subject.name}
            </h1>
            <p className="text-muted-foreground">
              {subject.topics.length} temas · {subject.progress}% completado
            </p>
          </div>
        </div>
      </div>

      {/* Progress Overview */}
      <Card className="border-border/50 bg-card shadow-sm">
        <CardContent className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Progreso de la materia</h3>
            <span className="text-2xl font-bold text-primary">{subject.progress}%</span>
          </div>
          <Progress value={subject.progress} className="h-3" />
          
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="flex items-center gap-3 rounded-xl bg-green/20 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green">
                <CheckCircle2 className="icon-green h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {subject.topics.filter((t) => t.status === "dominado").length}
                </p>
                <p className="text-xs text-muted-foreground">Dominados</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-orange/20 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange">
                <AlertCircle className="icon-orange h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {subject.topics.filter((t) => t.status === "repasar").length}
                </p>
                <p className="text-xs text-muted-foreground">Repasar</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-pink/20 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink">
                <XCircle className="icon-pink h-5 w-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {subject.topics.filter((t) => t.status === "critico").length}
                </p>
                <p className="text-xs text-muted-foreground">Críticos</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Topics List */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Lista de temas</h2>
        
        <div className="space-y-3">
          {subject.topics.map((topic) => {
            const config = statusConfig[topic.status]
            const StatusIcon = config.icon

            return (
              <Card
                key={topic.id}
                className="group border-border/50 bg-card shadow-sm transition-all duration-200 hover:shadow-md"
              >
                <CardContent className="flex items-center gap-4 p-5">
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-xl",
                      topic.status === "dominado" && "bg-green",
                      topic.status === "repasar" && "bg-orange",
                      topic.status === "critico" && "bg-pink"
                    )}
                  >
                    <StatusIcon
                      className={cn(
                        "h-6 w-6",
                        topic.status === "dominado" && "icon-green",
                        topic.status === "repasar" && "icon-orange",
                        topic.status === "critico" && "icon-pink"
                      )}
                    />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h3 className="font-semibold text-foreground">{topic.name}</h3>
                      <Badge
                        variant="outline"
                        className={cn("text-xs font-medium", config.className)}
                      >
                        {config.label}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress 
                        value={topic.progress} 
                        className="h-2 flex-1"
                      />
                      <span className="min-w-[3rem] text-right text-sm font-medium text-muted-foreground">
                        {topic.progress}%
                      </span>
                    </div>
                  </div>

                  <Button
                    onClick={() => onStartEvaluation(topic)}
                    className="gap-2 rounded-xl opacity-0 transition-all duration-200 group-hover:opacity-100"
                  >
                    <Play className="h-4 w-4" />
                    Evaluar
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {subject.topics.length === 0 && (
          <Card className="border-dashed border-border/50 bg-purple/20">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <p className="text-muted-foreground">
                No hay temas en esta materia todavía.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
