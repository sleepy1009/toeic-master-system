import useExamStore from '../../store/examStore';

const ReadingPassageItem = ({ data }) => {
  const { part, passage_text, image_url, questions } = data;
  const { answers, setAnswer } = useExamStore();

  return (
    <div className="mb-10 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col lg:flex-row">
      
      <div className="lg:w-1/2 p-6 bg-gray-50 border-b lg:border-b-0 lg:border-r border-gray-200">
        <div className="sticky top-6 h-max">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded font-bold mb-4 uppercase border border-blue-200">
            Questions {questions[0].question_number} - {questions[questions.length - 1].question_number} refer to the following {part === 6 ? 'text' : 'passage'}
          </span>
          
          {image_url && <img src={image_url} alt="Reading Material" className="mb-4 max-w-full rounded border shadow-sm" />}
          
          {passage_text && (
            <div className="text-gray-800 leading-relaxed whitespace-pre-wrap text-sm md:text-base bg-white p-4 rounded border">
              {passage_text}
            </div>
          )}
        </div>
      </div>

      <div className="lg:w-1/2 p-6 space-y-8">
        {questions.map((q) => (
          <div key={q.question_number} id={`question-${q.question_number}`}>
            <div className="flex items-start mb-4">
              <span className="font-bold text-lg w-10 shrink-0 text-blue-700">{q.question_number}.</span>
              <p className="text-gray-800 font-medium mt-1">{q.text}</p>
            </div>

            <div className="pl-10 space-y-2">
              {['A', 'B', 'C', 'D'].map((opt) => (
                <label 
                  key={opt} 
                  className={`flex items-center p-3 rounded-lg border cursor-pointer transition 
                    ${answers[q.question_number] === opt ? 'bg-blue-50 border-blue-500 ring-1 ring-blue-500' : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  <input 
                    type="radio" 
                    name={`q-${q.question_number}`} 
                    value={opt}
                    checked={answers[q.question_number] === opt}
                    onChange={() => setAnswer(q.question_number, opt)}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-3 font-bold text-gray-700 w-6">{opt}.</span>
                  <span className="text-gray-700">{q.options && q.options[opt]}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ReadingPassageItem;