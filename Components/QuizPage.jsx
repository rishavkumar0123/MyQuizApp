import { useEffect, useState } from "react";
import que from "./Questions";
import "./QuizPage.css";

function QuizPage() {
  const [answer, setAnswer] = useState({});
  const [time, setTime] = useState(30);

  useEffect(() => {
    if (time > 0) {
      const timer = setTimeout(() => setTime(time - 1), 1000);
      return () => clearTimeout(timer);
    } else {
        handleNext()
    }
  }, [handleNext, time]);

  const handleChange = (id, opt) => {
    setAnswer({ ...answer, [id]: opt });
  };

  const [current, setCurrent] = useState(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleNext = () => {
    setTime(30)
    if (current < que.length){
        setCurrent(current + 1);
    }
  };

  const handlePrev = () => {
    if (current != 0) setCurrent(current - 1);
  };
  const handleSubmit = () => {};

  return (
    <>
      <h2>Quiz Page</h2>
      <div className="questionCard">
        <div className="timeQue">
          <p>
            Q{current + 1}. {que[current].question}
          </p>
          <p className="time">Time Left : {time} sec</p>
        </div>

        {que[current].options.map((opt, index) => {
          return (
            <label key={index}>
              <input
                type="radio"
                name={`question-${que[current].id}`}
                value={opt}
                checked={answer[que[current].id] === opt}
                onChange={() => handleChange(que[current].id, opt)}
              />
              
              {opt}
              <br />
            </label>
          );
        })}

        <div className="navigationButtons">
          <button onClick={handlePrev} disabled={current === 0}>
            Prev
          </button>
          <button onClick={handleSubmit}>Submit</button>
          <button onClick={handleNext} disabled={current === que.length - 1}>
            Next
          </button>
        </div>

        {/* <pre>{JSON.stringify(answers, null, 2)}</pre> debugging output */}
      </div>
    </>
  );
}

export default QuizPage;

// {que.map((q) => (
//           <div key={q.id} style={{ marginBottom: "20px" }}>
//             <p>Time Left : {time} sec</p>
//             <h3>{q.question}</h3>

//             {q.options.map((opt, index) => (
//               <label
//                 key={index}
//                 style={{ display: "block", marginLeft: "20px" }}
//               >
//                 <input
//                   type="radio"
//                   name={`question-${q.id}`} // ensures only one option per question
//                   value={opt}
//                   checked={answer[q.id] === opt}
//                   onChange={() => handleChange(q.id, opt)}
//                 />
//                 {opt}
//               </label>
//             ))}
//             <button>Next</button>
//           </div>

//         ))}