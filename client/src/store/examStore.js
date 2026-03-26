import { create } from 'zustand';

const useExamStore = create((set) => ({
  answers: {},
  timeLeft: 7200,
  isSubmitting: false,

  setAnswer: (questionNumber, choice) => set((state) => ({
    answers: { ...state.answers, [questionNumber]: choice }
  })),

  decrementTime: () => set((state) => ({
    timeLeft: state.timeLeft > 0 ? state.timeLeft - 1 : 0
  })),

  resetExam: (initialTime = 7200) => set({
    answers: {},
    timeLeft: initialTime,
    isSubmitting: false
  }),

  setSubmitting: (status) => set({ isSubmitting: status })
}));

export default useExamStore;