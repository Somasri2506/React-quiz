import React, { useState, useEffect } from "react";
import Questions from "./data/Questions"; 

const Quiz = () => {
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({}); 
  const [showResults, setShowResults] = useState(false); 

  useEffect(() => {
    
    const shuffled = [...Questions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 10);
    setQuizQuestions(selected);
  }, []);

  
  const handleAnswerSelect = (questionIndex, optionIndex) => {
    setUserAnswers({
      ...userAnswers,
      [questionIndex]: optionIndex, 
    });
  };

  
  const handleShowResults = () => {
    
    if (Object.keys(userAnswers).length === quizQuestions.length) {
      setShowResults(true);
    } else {
      alert("Please answer all questions before viewing results!");
    }
  };

  
  const allAnswered = quizQuestions.length > 0 && Object.keys(userAnswers).length === quizQuestions.length;

  
  const calculateResults = () => {
    let correctCount = 0;
    let wrongCount = 0;
    const results = quizQuestions.map((q, index) => {
      const selectedOptionIndex = userAnswers[index];
      const isCorrect = selectedOptionIndex === q.correct; 
      
      if (isCorrect) {
        correctCount++;
      } else if (selectedOptionIndex !== undefined) {
        wrongCount++;
      }

      return {
        question: q.q,
        selectedAnswer: selectedOptionIndex !== undefined ? q.options[selectedOptionIndex] : "Not answered",
        correctAnswer: q.options[q.correct],
        isCorrect: isCorrect,
      };
    });

    return { correctCount, wrongCount, results };
  };

 

  if (showResults) {
    const { correctCount, wrongCount, results } = calculateResults();
    
    
    return (
      <div >
        <h1 >Quiz Results!</h1>
        <div >
          <p > Correct Answers: {correctCount}</p>
          <p > Wrong Answers: {wrongCount}</p>
          <button
            onClick={() => setShowResults(false)}
            
          >
            Review Questions
          </button>
        </div>

        <h2 >Detailed Review:</h2>
        
        {results.map((r, index) => (
          <div key={index} className={` ${r.isCorrect ? 'Result' : 'Disabled'}`}>
            <p >
              {index + 1}. {r.question}
            </p>
            <p>
              Your Answer: <span>{r.selectedAnswer}</span>
              {r.isCorrect ? ' (Correct)' : ' (Wrong)'}
            </p>
            {!r.isCorrect && (
              <p >
                Correct Answer: <span >{r.correctAnswer}</span>
              </p>
            )}
          </div>
        ))}

        <button
          onClick={() => {
            
            setQuizQuestions([]);
            setUserAnswers({});
            setShowResults(false);
            
            window.location.reload();
          }}
          
        >
          Start New Quiz
        </button>
      </div>
    );
  }

 
  return (
    <div>
      <h1 >Quiz Time!</h1>

      {quizQuestions.map((q, index) => (
        <div key={index} >
          <p >
            {index + 1}. {q.q}
          </p>
          <ul>
            {q.options.map((opt, i) => (
              <li key={i} >
                <label >
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={i}
                    checked={userAnswers[index] === i} 
                    onChange={() => handleAnswerSelect(index, i)}
                    
                  />
                  {opt}
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
      
     
      <div >
        <button
          onClick={handleShowResults}
          disabled={!allAnswered} 
          className={`Button ${
            allAnswered
              ? 'Result'
              : 'Disabled'
          }`}
        >
          {allAnswered ? 'Get Results' : `Answer all ${quizQuestions.length} Questions (${Object.keys(userAnswers).length}/${quizQuestions.length})`}
        </button>
        {!allAnswered && <p >Please answer all questions.</p>}
      </div>
    </div>
  );
};

export default Quiz;