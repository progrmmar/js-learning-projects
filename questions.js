const questions = [
    {
        category: "Science",
        question: "What's the velocity rule ?",
        choices: ["vt", "ut+(1/2)at^2", "u+at"],
        answer: "u+at"
    },
    {
        category: "Science",
        question: "Who did invent E=mc^2 rule?",
        choices: ["Albert Einstein", "Newton", "Nicola Tesla"],
        answer: "Albert Einstein"
    },
    {
        category: "Bangla",
        question: "When did Rabindranath born?",
        choices: ["1862", "1940", "1861"],
        answer: "1861"
    },
    {
        category: "Bangla",
        question: "Who wrote the story 'Shuva' ?",
        choices: ["Rabindranath", "Bangkim Chandra", "Madhusudan Datta"],
        answer: "Rabindranath"
    },
    {
        category: "English",
        question: "Which can go after a subject ?",
        choices: ["Noun", "Adjective", "Verb"],
        answer: "Verb"
    }
];

// getting a Random question
function getRandomQuestion(questions) {
    const min = 0;
    const max = questions.length;

    const qIndex = Math.floor(Math.random() * (max - min) + min);

    return questions[qIndex];
    // promise(questions[qIndex]);
}

// getting computer random choice
function getRandomComputerChoice(question) {
    const min = 0;
    const max = question.choices.length;

    const choiceIndex = Math.floor(Math.random() * (max - min) + min);

    return question.choices[choiceIndex];
    // calling next work
    // promise(question, question.choices[choiceIndex]);
}

// getting results
function getResults(question, computerChoice) {
    if (question.answer === computerChoice) {
        return "The computer's choice is correct";
    }
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
}

const question = getRandomQuestion(questions);
const computerChoice = getRandomComputerChoice(question);
const result = getResults(question, computerChoice);
console.log(question);
console.log(computerChoice);
console.log(result);
// running the app
/*const result = getRandomQuestion(question => {
    getRandomComputerChoice(question, (question, computerChoice) => {
        getResults(question, computerChoice);
    });
});

console.log(result);
*/
