

const data = [
        {
            id: 1,
            question: "What is the capital of France?",
            explanation: "Paris is the capital and largest city of France.",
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
            explanation: "Jupiter is the largest planet in our solar system.",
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
            explanation: "Gold's chemical symbol is Au, from its Latin name, aurum.",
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
            explanation: "2 is the smallest prime number because its only positive divisors are 1 and 2.",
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
            explanation: "Guacamole is made primarily from mashed avocados.",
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
            explanation: "The blue whale is the largest mammal and the largest known animal on Earth.",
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
            explanation: "Tokyo is the capital of Japan and the seat of its government.",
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
            explanation: "Diamond is the hardest naturally occurring mineral on the Mohs hardness scale.",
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
            explanation: "The Pacific Ocean is the largest ocean on Earth by surface area.",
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
            question: "What is the most widely spoken language in the world by number of native speakers?",
            explanation: "Mandarin Chinese has the most native speakers of any language.",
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
