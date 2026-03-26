import useExamStore from '../../store/examStore';

const QuestionItem = ({ data }) => {
  const { part, image_url, questions } = data;
  const { answers, setAnswer } = useExamStore();

  return (
    <div className="mb-10 p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
      
      {image_url && (
        <div className="mb-6 flex justify-start">
          <img 
            src={image_url} 
            alt="Question Context" 
            className="w-[400px] h-[250px] object-contain object-left bg-gray-50 border border-gray-200 rounded p-2"
          />
        </div>
      )}

      {questions.map((q) => (
        <div key={q.question_number} id={`question-${q.question_number}`} className="mb-8 last:mb-0">
          
          <div className="flex items-start mb-4">
            <span className="font-bold text-lg w-10 shrink-0 text-blue-700">{q.question_number}.</span>
            
            {q.text ? (
              <p className="text-gray-800 text-lg font-medium">{q.text}</p>
            ) : (
              <p className="text-gray-400 italic">
                {part <= 2 ? "Hãy nghe Audio và chọn đáp án chính xác nhất." : ""}
              </p>
            )}
          </div>

          <div className="pl-10 space-y-3">
            {['A', 'B', 'C', 'D'].map((opt) => {
              if (part === 2 && opt === 'D') return null;

              const optionText = q.options && q.options[opt] ? q.options[opt] : '';

              return (
                <label 
                  key={opt} 
                  className={`flex items-center p-3 rounded-lg border cursor-pointer transition 
                    ${answers[q.question_number] === opt 
                      ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500' 
                      : 'border-gray-200 hover:bg-gray-50'
                    }`}
                >
                  <input 
                    type="radio" 
                    name={`q-${q.question_number}`} 
                    value={opt}
                    checked={answers[q.question_number] === opt}
                    onChange={() => setAnswer(q.question_number, opt)}
                    className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 font-bold text-gray-700 w-8">{opt}.</span>
                  {optionText && <span className="text-gray-700">{optionText}</span>}
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionItem;