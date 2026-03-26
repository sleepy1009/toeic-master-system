const calculateSectionScore = (correctAnswers, isListening) => {
    if (correctAnswers === 0) return 5;
    if (correctAnswers >= 100) return 495;

    if (isListening) {
        if (correctAnswers <= 6) return 5 + correctAnswers * 5;
        if (correctAnswers <= 93) return 35 + (correctAnswers - 6) * 5;
        return 470 + (correctAnswers - 93) * 5; 
    } 
    else {
        if (correctAnswers <= 9) return 5 + correctAnswers * 5;
        if (correctAnswers <= 97) return 50 + (correctAnswers - 9) * 5;
        return 485 + (correctAnswers - 97) * 5; 
    }
};

module.exports = { calculateSectionScore };