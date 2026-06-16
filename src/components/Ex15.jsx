import React, { useReducer } from 'react';

// --- 1. COUNTER REDUCER CONFIG ---
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT': return { count: state.count + 1 };
    case 'DECREMENT': return { count: state.count - 1 };
    case 'RESET': return { count: 0 };
    default: return state;
  }
}

// --- 2. QUIZ BANK REDUCER CONFIG ---
const quizQuestions = [
  { id: 1, question: "Ngôn ngữ nào chạy chính trên trình duyệt Web?", options: ["Java", "Python", "JavaScript", "C++"], answer: "JavaScript" },
  { id: 2, question: "React là thư viện của ngôn ngữ nào?", options: ["PHP", "JavaScript", "Ruby", "TypeScript"], answer: "JavaScript" },
  { id: 3, question: "Hook nào dùng để quản lý cục bộ State trong React?", options: ["useEffect", "useState", "useContext", "useReducer"], answer: "useState" }
];

const quizInitialState = {
  currentQuestion: 0,
  selectedOption: '',
  score: 0,
  showScore: false,
};

function quizReducer(state, action) {
  switch (action.type) {
    case 'SELECT_OPTION':
      return { ...state, selectedOption: action.payload };
    case 'NEXT_QUESTION': {
      const isCorrect = state.selectedOption === quizQuestions[state.currentQuestion].answer;
      const nextIndex = state.currentQuestion + 1;
      const finished = nextIndex >= quizQuestions.length;
      return {
        ...state,
        score: isCorrect ? state.score + 1 : state.score,
        currentQuestion: finished ? state.currentQuestion : nextIndex,
        showScore: finished,
        selectedOption: '' // reset cho câu tiếp theo
      };
    }
    case 'RESTART_QUIZ':
      return quizInitialState;
    default:
      return state;
  }
}

export default function Ex15_useReducer() {
  // Khởi tạo useReducer cho bộ đếm
  const [counterState, counterDispatch] = useReducer(counterReducer, { count: 0 });

  // Khởi tạo useReducer cho Question Bank
  const [quizState, quizDispatch] = useReducer(quizReducer, quizInitialState);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ color: '#ea580c' }}>Exercise 15: useReducer Hooks</h2>

      {/* Part 1: Simple Counter */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '15px', borderRadius: '8px' }}>
        <h4>1. Standard Counter using useReducer</h4>
        <p>Giá trị count hiện tại: <strong style={{ fontSize: '18px' }}>{counterState.count}</strong></p>
        <div className="d-flex gap-2">
          <button onClick={() => counterDispatch({ type: 'INCREMENT' })} className="btn btn-sm btn-success">+</button>
          <button onClick={() => counterDispatch({ type: 'DECREMENT' })} className="btn btn-sm btn-danger">-</button>
          <button onClick={() => counterDispatch({ type: 'RESET' })} className="btn btn-sm btn-secondary">Reset</button>
        </div>
      </div>

      {/* Part 2: Question Bank / Quiz Application */}
      <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', backgroundColor: '#fdfefe' }}>
        <h4>2. Question Bank Quiz App</h4>
        
        {quizState.showScore ? (
          <div className="text-center py-3">
            <h5>🎉 Bạn đã hoàn thành bài trắc nghiệm!</h5>
            <p style={{ fontSize: '18px' }}>Kết quả: <strong>{quizState.score} / {quizQuestions.length}</strong> câu đúng.</p>
            <button onClick={() => quizDispatch({ type: 'RESTART_QUIZ' })} className="btn btn-sm btn-warning">Làm Lại Từ Đầu</button>
          </div>
        ) : (
          <div>
            <div className="mb-2 text-muted" style={{ fontSize: '13px' }}>
              Câu hỏi {quizState.currentQuestion + 1} trên tổng số {quizQuestions.length}
            </div>
            <h5 className="mb-3">{quizQuestions[quizState.currentQuestion].question}</h5>
            
            <div className="d-flex flex-column gap-2 mb-3">
              {quizQuestions[quizState.currentQuestion].options.map((option, idx) => (
                <label key={idx} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: '6px', cursor: 'pointer', backgroundColor: quizState.selectedOption === option ? '#fff7ed' : '#fff', borderColor: quizState.selectedOption === option ? '#f97316' : '#e2e8f0' }}>
                  <input 
                    type="radio" 
                    name="quiz-option" 
                    value={option} 
                    checked={quizState.selectedOption === option}
                    onChange={() => quizDispatch({ type: 'SELECT_OPTION', payload: option })}
                    className="me-2"
                  />
                  {option}
                </label>
              ))}
            </div>

            <button 
              onClick={() => quizDispatch({ type: 'NEXT_QUESTION' })} 
              disabled={!quizState.selectedOption} 
              className="btn btn-orange"
              style={{ backgroundColor: '#f97316', color: '#fff', border: 'none', padding: '6px 16px', borderRadius: '4px' }}
            >
              {quizState.currentQuestion === quizQuestions.length - 1 ? 'Nộp Bài & Xem Điểm' : 'Câu Kế Tiếp ➔'}
            </button>
          </div>
        )}
      </div>

    </div>
  );
}