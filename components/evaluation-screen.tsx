"use client"

import { useState } from "react"
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import type { Topic } from "@/app/page"

interface EvaluationScreenProps {
  topic: Topic
  onComplete: (correct: number, total: number) => void
  onBack: () => void
}

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
}

const generateQuestions = (topicName: string): Question[] => {
  return [
    {
      id: 1,
      question: `¿Cuál es el concepto fundamental de ${topicName}?`,
      options: [
        "Opción correcta relacionada con el tema",
        "Opción incorrecta A",
        "Opción incorrecta B",
        "Opción incorrecta C",
      ],
      correct: 0,
    },
    {
      id: 2,
      question: `En el contexto de ${topicName}, ¿qué afirmación es verdadera?`,
      options: [
        "Afirmación incorrecta A",
        "Afirmación correcta sobre el tema",
        "Afirmación incorrecta B",
        "Afirmación incorrecta C",
      ],
      correct: 1,
    },
    {
      id: 3,
      question: `¿Cuál es la mejor práctica al trabajar con ${topicName}?`,
      options: [
        "Práctica incorrecta A",
        "Práctica incorrecta B",
        "La mejor práctica recomendada",
        "Práctica incorrecta C",
      ],
      correct: 2,
    },
    {
      id: 4,
      question: `¿Qué problema resuelve ${topicName}?`,
      options: [
        "Problema no relacionado A",
        "Problema no relacionado B",
        "Problema no relacionado C",
        "El problema principal que resuelve",
      ],
      correct: 3,
    },
    {
      id: 5,
      question: `¿Cuándo es más útil aplicar ${topicName}?`,
      options: [
        "El escenario más apropiado",
        "Escenario inapropiado A",
        "Escenario inapropiado B",
        "Escenario inapropiado C",
      ],
      correct: 0,
    },
  ]
}

export function EvaluationScreen({ topic, onComplete, onBack }: EvaluationScreenProps) {
  const [questions] = useState<Question[]>(() => generateQuestions(topic.name))
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [answers, setAnswers] = useState<{ selected: number; correct: boolean }[]>([])

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const handleSelectOption = (index: number) => {
    if (showResult) return
    setSelectedOption(index)
  }

  const handleConfirmAnswer = () => {
    if (selectedOption === null) return

    const isCorrect = selectedOption === currentQuestion.correct
    if (isCorrect) {
      setCorrectAnswers((prev) => prev + 1)
    }
    
    setAnswers([...answers, { selected: selectedOption, correct: isCorrect }])
    setShowResult(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
      setSelectedOption(null)
      setShowResult(false)
    } else {
      onComplete(correctAnswers + (selectedOption === currentQuestion.correct ? 0 : 0), questions.length)
    }
  }

  const handleFinish = () => {
    onComplete(correctAnswers, questions.length)
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <Button
          variant="ghost"
          onClick={onBack}
          className="-ml-2 gap-2 rounded-xl text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Cancelar evaluación
        </Button>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground lg:text-3xl">
            Evaluación: {topic.name}
          </h1>
          <p className="text-muted-foreground">
            Responde las preguntas para evaluar tu conocimiento
          </p>
        </div>
      </div>

      {/* Progress */}
      <Card className="border-border/50 bg-card shadow-sm">
        <CardContent className="p-5">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="font-medium text-muted-foreground">
              Pregunta {currentQuestionIndex + 1} de {questions.length}
            </span>
            <span className="font-semibold icon-green">
              {correctAnswers} correctas
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card className="border-border/50 bg-card shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-semibold leading-relaxed text-foreground">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === index
            const isCorrect = index === currentQuestion.correct
            const showCorrect = showResult && isCorrect
            const showIncorrect = showResult && isSelected && !isCorrect

            return (
              <button
                key={index}
                onClick={() => handleSelectOption(index)}
                disabled={showResult}
                className={cn(
                  "flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200",
                  !showResult && !isSelected && "border-border hover:border-blue/50 hover:bg-blue/5",
                  !showResult && isSelected && "border-blue bg-blue/10",
                  showCorrect && "border-green bg-green/10",
                  showIncorrect && "border-pink bg-pink/10"
                )}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold",
                    !showResult && !isSelected && "bg-secondary text-muted-foreground",
                    !showResult && isSelected && "bg-blue text-white",
                    showCorrect && "bg-green text-white",
                    showIncorrect && "bg-pink text-white"
                  )}
                >
                  {showCorrect ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : showIncorrect ? (
                    <XCircle className="h-5 w-5" />
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </div>
                <span
                  className={cn(
                    "font-medium",
                    showCorrect && "icon-green",
                    showIncorrect && "icon-pink",
                    !showResult && "text-foreground"
                  )}
                >
                  {option}
                </span>
              </button>
            )
          })}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        {!showResult ? (
          <Button
            onClick={handleConfirmAnswer}
            disabled={selectedOption === null}
            className="rounded-xl px-8"
            size="lg"
          >
            Confirmar respuesta
          </Button>
        ) : currentQuestionIndex < questions.length - 1 ? (
          <Button
            onClick={handleNextQuestion}
            className="rounded-xl px-8"
            size="lg"
          >
            Siguiente pregunta
          </Button>
        ) : (
          <Button
            onClick={handleFinish}
            className="rounded-xl px-8"
            size="lg"
          >
            Ver resultados
          </Button>
        )}
      </div>
    </div>
  )
}
