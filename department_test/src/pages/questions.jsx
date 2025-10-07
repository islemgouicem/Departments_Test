import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import questionsData from "../data/questions.json"
import { answersToCounts } from "../logic/answers_analysis"
import { getMajorityType, getDepartmentInfo } from "../logic/personality_analysis"


const Test = () => {

    const navigate = useNavigate()
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [answers, setAnswers] = useState({})
    const [selectedOption, setSelectedOption] = useState(null)

    const totalQuestions = questionsData.length
    const progress = ((currentQuestion) / totalQuestions) * 100

    useEffect(() => {
        // Load saved answer for current question
        if (answers[currentQuestion] !== undefined) {
            setSelectedOption(answers[currentQuestion])
        } else {
            setSelectedOption(null)
        }
    }, [currentQuestion, answers])

    const handleOptionSelect = optionIndex => {
        setSelectedOption(optionIndex)
    }

    const handleContinue = () => {
        if (selectedOption !== null) {
            const updatedAnswers = { ...answers, [currentQuestion]: selectedOption }
            setAnswers(updatedAnswers)
            console.log(selectedOption)

            if (currentQuestion < totalQuestions - 1) {
                setCurrentQuestion(currentQuestion + 1)
            } else {
                // ANALYSIS
                const counts = answersToCounts(updatedAnswers)
                const mbtiType = getMajorityType(counts)
                const department = getDepartmentInfo(mbtiType)

                console.log("MBTI Type:", mbtiType)
                console.log("Department Info:", department)

                navigate("/results")
            }
        }
    }


    const handleBack = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion(currentQuestion - 1)
        } else {
            navigate("/")
        }
    }

    const question = questionsData[currentQuestion]

    return (
        <div className="min-h-screen grid-pattern flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-2xl relative">




                {/* Main card */}
                <div className="quiz-card relative">

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-2xl md:text-3xl font-black mb-2 uppercase tracking-tight">
                            Department Selection Test
                        </h1>
                        <p className="text-sm font-medium">Skill&Tell and ESCC</p>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-lg font-bold text-[hsl(var(--accent))]">
                                {Math.round(progress)}%
                            </span>
                            <div className="flex gap-2">
                                {[...Array(totalQuestions)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-6 h-6 rounded border-2 border-black transition-all duration-300 ${i <= currentQuestion
                                                ? "bg-[hsl(var(--accent))]"
                                                : "bg-white"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Question */}
                    <div className="mb-8">
                        <h2 className="text-xl md:text-2xl font-bold text-center mb-4">
                            Question n°{currentQuestion + 1}
                        </h2>
                        <p className="text-base md:text-lg text-center font-medium mb-8">
                            {question.question}
                        </p>

                        {/* Options */}
                        <div className="space-y-4 font-gilroy-medium">
                            {question.options.map((option, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleOptionSelect(index)}
                                    className={
                                        selectedOption === index
                                            ? "answer-option-selected"
                                            : "answer-option-default"
                                    }
                                >
                                    {option.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Navigation buttons */}
                    <div className="flex justify-between gap-4 mt-8">
                        <button onClick={handleBack} className="btn-quiz-secondary">
                            BACK
                        </button>
                        <button
                            onClick={handleContinue}
                            disabled={selectedOption === null}
                            className={`btn-quiz-orange flex items-center gap-2 ${selectedOption === null ? "opacity-50 cursor-not-allowed" : ""
                                }`}
                        >
                            CONTINUE
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Test
