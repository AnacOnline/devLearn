import { useState } from "react";
import "../Slider.css";

const quizData = [
  {
    id: "html",
    title: "Quiz HTML5",
    badge: "Structure",
    question: "Quelle balise HTML5 est sémantiquement recommandée pour regrouper des liens de navigation ?",
    options: ["<section>", "<nav>", "<header>", "<menu>"],
    answerIndex: 1,
    explanation: "La balise <nav> indique expressément aux navigateurs et aux lecteurs d'écran qu'il s'agit d'une zone de navigation.",
  },
  {
    id: "css",
    title: "Quiz CSS3",
    badge: "Flexbox",
    question: "Quelle propriété CSS permet de centrer un élément enfant le long de l'axe transversal dans un conteneur flex ?",
    options: ["justify-content: center", "align-items: center", "align-content: center", "text-align: center"],
    answerIndex: 1,
    explanation: "Dans un conteneur flexbox, 'align-items' aligne les éléments sur l'axe secondaire (transversal) tandis que 'justify-content' contrôle l'axe principal.",
  },
  {
    id: "js",
    title: "Quiz JavaScript",
    badge: "ES6+",
    question: "Quelle est la sortie de console.log(typeof NaN) en JavaScript moderne ?",
    options: ["'undefined'", "'nan'", "'number'", "'object'"],
    answerIndex: 2,
    explanation: "Bien que NaN signifie 'Not-a-Number', son type primitif sous la norme IEEE 754 en JavaScript est 'number'.",
  },
];

const Slider = () => {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [feedback, setFeedback] = useState({});

  const handleSelectOption = (tabIdx, optionIdx) => {
    const isCorrect = optionIdx === quizData[tabIdx].answerIndex;
    setSelectedAnswers((prev) => ({ ...prev, [tabIdx]: optionIdx }));
    setFeedback((prev) => ({
      ...prev,
      [tabIdx]: {
        isCorrect,
        message: isCorrect
          ? "Excellente réponse ! 🎉"
          : "Ce n'est pas tout à fait ça. Réessayez !",
      },
    }));
  };

  const currentQuiz = quizData[activeTabIndex];
  const userChoice = selectedAnswers[activeTabIndex];
  const userFeedback = feedback[activeTabIndex];

  return (
    <div className="slider-wrapper">
      {/* Tab Navigation Header */}
      <div className="tabs-container" role="tablist" aria-label="Onglets de quiz">
        {quizData.map((quiz, index) => (
          <button
            key={quiz.id}
            role="tab"
            aria-selected={activeTabIndex === index}
            className={`tab-item ${activeTabIndex === index ? "active" : ""}`}
            onClick={() => setActiveTabIndex(index)}
          >
            {quiz.title}
          </button>
        ))}
        {/* Dynamic sliding indicator pill */}
        <div
          className="sliding-indicator"
          style={{
            width: `${100 / quizData.length}%`,
            left: `${(activeTabIndex * 100) / quizData.length}%`,
          }}
        />
      </div>

      {/* Tab Content Box */}
      <div className="tab-card">
        <div className="tab-card-header">
          <span className="quiz-badge">{currentQuiz.badge}</span>
          <span className="quiz-progress">
            Question {activeTabIndex + 1} sur {quizData.length}
          </span>
        </div>

        <h3 className="quiz-question">{currentQuiz.question}</h3>

        <div className="options-grid">
          {currentQuiz.options.map((option, idx) => {
            const isSelected = userChoice === idx;
            const isCorrect = idx === currentQuiz.answerIndex;
            let optionClass = "option-btn";

            if (isSelected) {
              optionClass += isCorrect ? " correct" : " incorrect";
            }

            return (
              <button
                key={idx}
                type="button"
                className={optionClass}
                onClick={() => handleSelectOption(activeTabIndex, idx)}
              >
                <span className="option-indicator">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="option-text">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Feedback area */}
        {userFeedback && (
          <div
            className={`feedback-box ${
              userFeedback.isCorrect ? "feedback-success" : "feedback-error"
            }`}
          >
            <p className="feedback-title">{userFeedback.message}</p>
            <p className="feedback-explanation">{currentQuiz.explanation}</p>
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      <div className="slider-controls">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={activeTabIndex === 0}
          onClick={() => setActiveTabIndex((prev) => Math.max(0, prev - 1))}
        >
          &larr; Pr&eacute;c&eacute;dent
        </button>

        <div className="dot-indicators">
          {quizData.map((_, i) => (
            <button
              key={i}
              className={`dot ${activeTabIndex === i ? "active-dot" : ""}`}
              onClick={() => setActiveTabIndex(i)}
              aria-label={`Aller à la question ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={activeTabIndex === quizData.length - 1}
          onClick={() =>
            setActiveTabIndex((prev) =>
              Math.min(quizData.length - 1, prev + 1)
            )
          }
        >
          Suivant &rarr;
        </button>
      </div>
    </div>
  );
};

export default Slider;
