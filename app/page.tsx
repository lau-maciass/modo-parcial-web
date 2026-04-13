"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/dashboard"
import { TopicsView } from "@/components/topics-view"
import { EvaluationScreen } from "@/components/evaluation-screen"
import { ResultsScreen } from "@/components/results-screen"

export type View = "dashboard" | "topics" | "evaluation" | "results"

export interface Topic {
  id: string
  name: string
  status: "dominado" | "repasar" | "critico"
  progress: number
}

export interface Subject {
  id: string
  name: string
  icon: string
  topics: Topic[]
  progress: number
}

const initialSubjects: Subject[] = [
  {
    id: "1",
    name: "Programación",
    icon: "💻",
    progress: 65,
    topics: [
      { id: "1-1", name: "Recursividad", status: "critico", progress: 25 },
      { id: "1-2", name: "Arreglos", status: "repasar", progress: 60 },
      { id: "1-3", name: "Funciones", status: "dominado", progress: 90 },
      { id: "1-4", name: "Estructuras de datos", status: "repasar", progress: 55 },
    ],
  },
  {
    id: "2",
    name: "Matemáticas",
    icon: "📐",
    progress: 45,
    topics: [
      { id: "2-1", name: "Derivadas", status: "repasar", progress: 50 },
      { id: "2-2", name: "Integrales", status: "critico", progress: 30 },
      { id: "2-3", name: "Límites", status: "dominado", progress: 85 },
    ],
  },
  {
    id: "3",
    name: "Física",
    icon: "⚡",
    progress: 72,
    topics: [
      { id: "3-1", name: "Cinemática", status: "dominado", progress: 88 },
      { id: "3-2", name: "Dinámica", status: "repasar", progress: 65 },
      { id: "3-3", name: "Energía", status: "dominado", progress: 80 },
    ],
  },
]

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("dashboard")
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects)
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)
  const [evaluationResults, setEvaluationResults] = useState<{
    correct: number
    total: number
    topic: Topic
  } | null>(null)

  const handleSelectSubject = (subject: Subject) => {
    setSelectedSubject(subject)
    setCurrentView("topics")
  }

  const handleStartEvaluation = (topic: Topic) => {
    setSelectedTopic(topic)
    setCurrentView("evaluation")
  }

  const handleEvaluationComplete = (correct: number, total: number) => {
    if (selectedTopic && selectedSubject) {
      const newProgress = Math.round((correct / total) * 100)
      let newStatus: Topic["status"] = "critico"
      if (newProgress >= 80) newStatus = "dominado"
      else if (newProgress >= 50) newStatus = "repasar"

      const updatedSubjects = subjects.map((s) => {
        if (s.id === selectedSubject.id) {
          const updatedTopics = s.topics.map((t) =>
            t.id === selectedTopic.id
              ? { ...t, progress: newProgress, status: newStatus }
              : t
          )
          const avgProgress = Math.round(
            updatedTopics.reduce((acc, t) => acc + t.progress, 0) /
              updatedTopics.length
          )
          return { ...s, topics: updatedTopics, progress: avgProgress }
        }
        return s
      })

      setSubjects(updatedSubjects)
      setEvaluationResults({
        correct,
        total,
        topic: { ...selectedTopic, progress: newProgress, status: newStatus },
      })
      setCurrentView("results")
    }
  }

  const handleBackToDashboard = () => {
    setCurrentView("dashboard")
    setSelectedSubject(null)
    setSelectedTopic(null)
    setEvaluationResults(null)
  }

  const handleBackToTopics = () => {
    setCurrentView("topics")
    setSelectedTopic(null)
    setEvaluationResults(null)
  }

  const handleAddSubject = (name: string) => {
    const newSubject: Subject = {
      id: Date.now().toString(),
      name,
      icon: "📚",
      progress: 0,
      topics: [],
    }
    setSubjects([...subjects, newSubject])
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        currentView={currentView}
        onNavigate={handleBackToDashboard}
        selectedSubject={selectedSubject}
      />
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto max-w-6xl px-6 py-8 lg:px-8 lg:py-10">
          {currentView === "dashboard" && (
            <Dashboard
              subjects={subjects}
              onSelectSubject={handleSelectSubject}
              onAddSubject={handleAddSubject}
            />
          )}
          {currentView === "topics" && selectedSubject && (
            <TopicsView
              subject={selectedSubject}
              onBack={handleBackToDashboard}
              onStartEvaluation={handleStartEvaluation}
            />
          )}
          {currentView === "evaluation" && selectedTopic && (
            <EvaluationScreen
              topic={selectedTopic}
              onComplete={handleEvaluationComplete}
              onBack={handleBackToTopics}
            />
          )}
          {currentView === "results" && evaluationResults && selectedSubject && (
            <ResultsScreen
              results={evaluationResults}
              subject={selectedSubject}
              onBackToTopics={handleBackToTopics}
              onBackToDashboard={handleBackToDashboard}
            />
          )}
        </div>
      </main>
    </div>
  )
}
