import React, { useRef, useState } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  let [index, setIndex] = useState(0);
  let [question, setQuestion] = useState(data[index]);
  let [lock, setLock] = useState(false);
  let [score, setScore] = useState(0);
  let [result, setResult] = useState(false);

  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option4 = useRef(null);

  let option_array = [option1, option2, option3, option4];

  const check = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setLock(true);
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
        setLock(true);
      }
    }
  };

  const next = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        return 0;
      }
      setIndex(++index);
      setQuestion(data[index]);
      setLock(false);
      option_array.map((option) => {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
        return null;
      });
    }
  };

  const reset = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);
  };

  // ✅ Directly calculate percentage for rendering
  const percentage = ((score / data.length) * 100).toFixed(2);

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {result ? (
        <>
          <div className="result-box">
            <div className="result-stats">
              <div className="stat-card">
                <h3>Correct</h3>
                <p>{score}</p>
              </div>
              <div className="stat-card">
                <h3>Total Questions</h3>
                <p>{data.length}</p>
              </div>
            </div>

            <div className="percentage-box">
              <h3>Percentage</h3>
              <p>{percentage}%</p>
            </div>
          </div>

          <button onClick={reset}>Reset</button>
        </>
      ) : (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>
          <ul>
            <li ref={option1} onClick={(e) => check(e, 1)}>
              {question.option1}
            </li>
            <li ref={option2} onClick={(e) => check(e, 2)}>
              {question.option2}
            </li>
            <li ref={option3} onClick={(e) => check(e, 3)}>
              {question.option3}
            </li>
            <li ref={option4} onClick={(e) => check(e, 4)}>
              {question.option4}
            </li>
          </ul>
          <button onClick={next}>Next</button>
          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;
