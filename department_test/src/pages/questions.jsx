import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import questionsData from "../data/questions.json"
import { answersToCounts } from "../logic/answers_analysis"
import { getMajorityType, getDepartmentInfo } from "../logic/personality_analysis"
import boltSticker from "../assets/bolt.png"
import dotsSticker from "../assets/dots.png"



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

            if (currentQuestion < totalQuestions - 1) {
                setCurrentQuestion(currentQuestion + 1)
            } else {
                // ANALYSIS
                const counts = answersToCounts(updatedAnswers)
                const mbtiType = getMajorityType(counts)
                const department = getDepartmentInfo(mbtiType)

                console.log(mbtiType)
                console.log("Department Info:", department)
                console.log("Department:", department["departments"][0]["department"])
                console.log("Info:", department["personality_summary"] + "\n" + department["departments"][0]["department_fit"])

                navigate("/results", {
                    state: {
                        department1: department["departments"][0]["department"],
                        description1: department["personality_summary"] + "\n" + department["departments"][0]["department_fit"],
                        department2: department["departments"][1]["department"],
                        description2: department["departments"][1]["department_fit"],
                        department3: department["departments"][2]["department"],
                        description3: department["departments"][2]["department_fit"]
                    }
                })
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
        <div className="min-h-screen grid-pattern flex items-center justify-center px-3 py-6 md:p-8">
            <div className="w-full max-w-sm md:max-w-xl relative">



                {/* Green Bolt Sticker (Top Left) */}
                <img
                    src={boltSticker}
                    alt="bolt"
                    className="absolute -top-7 -left-25 w-40 sm:w-40 rotate-[-5deg]"
                />

                {/* Dot Grid Sticker (Bottom Right) */}
                <img
                    src={dotsSticker}
                    alt="dots"
                    className="absolute -bottom-15 -right-22 w-32 opacity-90"
                />
                {/* Main card */}
                <div className="quiz-card relative overflow-hidden">

                    

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-xl sm:text-2xl md:text-3xl font-black mb-2 font-playfair font-normal">
                            Department Selection Test
                        </h1>
                        <p className="text-sm font-medium font-playfair font-normal">Skill and Tell</p>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-8 flex flex-col items-center">
                        <div className="flex flex-row items-center gap-0.5 md:gap-2">
                            <span className="text-sm md:text-lg font-bold text-accent">
                            {Math.round(progress)}%
                            </span>
                            <div className="flex gap-0.5 md:gap-1">
                            {[...Array(totalQuestions)].map((_, i) => {
                                const isAnswered = answers[i] !== undefined
                                const isCurrent = i === currentQuestion

                                return (
                                <div
                                    key={i}
                                    className={`w-3.5 h-3.5 md:w-6 md:h-6 rounded border-2 border-black transition-all duration-300 [0.5px_0.5px_0px_rgba(0,0,0,1)] md:shadow-[1px_1px_0px_rgba(0,0,0,1)] ${
                                        isAnswered || isCurrent ? "bg-accent" : "bg-white"
                                    }`}
                                />

                                )
                            })}
                            </div>
                        </div>
                    </div>



                    {/* Question */}
                    <div className="mb-8">
                        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-center mb-4">
                            Question n°{currentQuestion + 1}
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg text-center font-medium mb-2 sm:mb-3">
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
                                            ? "answer-option-selected shadow-[4px_4px_0px_rgba(0,0,0,1)]"
                                            : "answer-option-default"
                                    }
                                >
                                    {option.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Navigation buttons */}
                    <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 sm:gap-4 mt-8">
                        <button onClick={handleBack} className="btn-quiz-secondary flex justify-center items-center">
                            BACK
                        </button>

                        <button
                            onClick={handleContinue}
                            disabled={selectedOption === null}
                            className={`btn-quiz-orange flex justify-center items-center gap-2 ${
                            selectedOption === null ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                        >
                            CONTINUE
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Test
