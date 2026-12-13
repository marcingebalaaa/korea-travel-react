import { useState } from 'react'

export default function QuizSection({
  questions,
  bestScore,
  onSaveScore,
  onResetScore,
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setScore] = useState(0)

  const isFinished = currentIndex >= questions.length
  const currentQuestion = questions[currentIndex]
  const isAnswered = selectedOption !== null

  function handleOptionClick(optionIndex) {
    if (isAnswered) return
    setSelectedOption(optionIndex)
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1)
    }
  }

  function handleNextClick() {
    const nextIndex = currentIndex + 1
    if (nextIndex >= questions.length) {
      onSaveScore(score)
    }
    setCurrentIndex(nextIndex)
    setSelectedOption(null)
  }

  function handleRestart() {
    setCurrentIndex(0)
    setSelectedOption(null)
    setScore(0)
  }

  function getOptionClass(index) {
    if (!isAnswered) return 'quiz-option-btn'
    if (index === currentQuestion.correctIndex) return 'quiz-option-btn correct'
    if (index === selectedOption) return 'quiz-option-btn wrong'
    return 'quiz-option-btn'
  }

  return (
    <section id="quiz" className="section-padding bg-light">
      <h2>Sprawdź swoją wiedzę o Korei</h2>
      <p>Rozwiąż krótki quiz na podstawie informacji ze strony.</p>

      {bestScore !== null && (
        <p className="quiz-best-badge">
          Twój najlepszy zapisany wynik: <strong>{bestScore} / {questions.length}</strong>
        </p>
      )}

      <div className="quiz-card">
        {isFinished ? (
          <div className="quiz-summary">
            <h3>Twój wynik: {score} / {questions.length}</h3>
            <p>
              {score === questions.length
                ? 'Perfekcyjnie! Jesteś gotowy na podróż do Korei Południowej!'
                : score >= 3
                ? 'Świetny wynik! Znasz już najważniejsze ciekawostki o Korei.'
                : 'Dobry początek! Zajrzyj do sekcji wyżej i spróbuj ponownie.'}
            </p>
            <div className="quiz-actions">
              <button type="button" className="start-btn" onClick={handleRestart}>
                Zagraj ponownie
              </button>
              {bestScore !== null && (
                <button
                  type="button"
                  className="quiz-reset-btn"
                  onClick={onResetScore}
                >
                  Resetuj rekord
                </button>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="quiz-progress">
              Pytanie {currentIndex + 1} z {questions.length}
            </div>
            <h3 className="quiz-question">{currentQuestion.question}</h3>

            <div className="quiz-options">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  className={getOptionClass(index)}
                  disabled={isAnswered}
                  onClick={() => handleOptionClick(index)}
                >
                  {option}
                </button>
              ))}
            </div>

            {isAnswered && (
              <div className="quiz-footer">
                <p className="quiz-feedback">
                  {selectedOption === currentQuestion.correctIndex
                    ? 'Poprawna odpowiedź!'
                    : `Błędna odpowiedź. Prawidłowa to: ${
                        currentQuestion.options[currentQuestion.correctIndex]
                      }`}
                </p>
                <button
                  type="button"
                  className="start-btn"
                  onClick={handleNextClick}
                >
                  {currentIndex + 1 === questions.length
                    ? 'Zobacz wynik'
                    : 'Następne pytanie'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}