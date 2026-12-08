

const data = [
        {
            id: 1,
            question: "What is the capital of France?",
            options: [
                {
                    value: "Berlin",
                    isCorrect: false
                },
                {
                    value: "Madrid",
                    isCorrect: false
                },
                {
                    value: "Paris",
                    isCorrect: true
                },
                {
                    value: "Rome",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 2,
            question: "What is the largest planet in our solar system?",
            options: [
                {
                    value: "Earth",
                    isCorrect: false
                },
                {
                    value: "Jupiter",
                    isCorrect: true
                },
                {
                    value: "Mars",
                    isCorrect: false
                },
                {
                    value: "Saturn",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 3,
            question: "What is the chemical symbol for gold?",
            options: [
                {
                    value: "Au",
                    isCorrect: true
                },
                {
                    value: "Ag",
                    isCorrect: false
                },
                {
                    value: "Fe",
                    isCorrect: false
                },
                {
                    value: "Pb",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 4,
            question: "What is the smallest prime number?",
            options: [
                {
                    value: "0",
                    isCorrect: false
                },
                {
                    value: "1",
                    isCorrect: false
                },
                {
                    value: "2",
                    isCorrect: true
                },
                {
                    value: "3",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 5,
            question: "What is the main ingredient in guacamole?",
            options: [
                {
                    value: "Tomato",
                    isCorrect: false
                },
                {
                    value: "Avocado",
                    isCorrect: true
                },
                {
                    value: "Onion",
                    isCorrect: false
                },
                {
                    value: "Pepper",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 6,
            question: "What is the largest mammal in the world?",
            options: [
                {
                    value: "Elephant",
                    isCorrect: false
                },
                {
                    value: "Blue Whale",
                    isCorrect: true
                },
                {
                    value: "Giraffe",
                    isCorrect: false
                },
                {
                    value: "Great White Shark",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 7,
            question: "What is the capital of Japan?",
            options: [
                {
                    value: "Beijing",
                    isCorrect: false
                },
                {
                    value: "Seoul",
                    isCorrect: false
                },
                {
                    value: "Tokyo",
                    isCorrect: true
                },
                {
                    value: "Bangkok",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 8,
            question: "What is the hardest natural substance on Earth?",
            options: [
                {
                    value: "Gold",
                    isCorrect: false
                },
                {
                    value: "Iron",
                    isCorrect: false
                },
                {
                    value: "Diamond",
                    isCorrect: true
                },
                {
                    value: "Quartz",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        },
        {
            id: 9,
            question: "What is the largest ocean on Earth?",
            options: [
                {
                    value: "Atlantic Ocean",
                    isCorrect: false
                },
                {
                    value: "Indian Ocean",
                    isCorrect: false
                },
                {
                    value: "Arctic Ocean",
                    isCorrect: false
                },
                {
                    value: "Pacific Ocean",
                    isCorrect: true
                }
            ],
            result: "unanswered"
        },
        {
            id: 10,
            question: "What is the most widely spoken language in the world?",
            options: [
                {
                    value: "English",
                    isCorrect: false
                },
                {
                    value: "Mandarin",
                    isCorrect: true
                },
                {
                    value: "Spanish",
                    isCorrect: false
                },
                {
                    value: "Hindi",
                    isCorrect: false
                }
            ],
            result: "unanswered"
        }
    ]

export function getQuizData() {
    return data;
}

export function getPassedQuizCount() {
    return data.filter(quiz => quiz.result === "correct").length;
}

export function updateQuizResults(quizId: number, result: "correct" | "incorrect" | "unanswered") {
    data[quizId - 1].result = result;
}

export function resetQuizResults() {
    data.map(quiz => {
        quiz.result = "unanswered";
    });
    console.log(data);
}
