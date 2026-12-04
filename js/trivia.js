const getElement = selector => document.querySelector(selector);

function loadQuestion(num, count) {
    const question = questions[num - 1]

    getElement("#questionCounter").innerText = `Question ${count} of 10`;
    getElement("#questionText").innerText = question.content;
    getElement(".triviaImage img").src = question.image;

    document.querySelectorAll(".answerSelect").forEach((span, index) => {
        span.innerText = question.answers[index];
    });
};

function game() {
    const form = getElement("#triviaForm");
    const usedQuestions = [];
    let score = 0;
    let count = 1;
    let currentQuestion = 0;
    const getRandomNum = (from, to, without) => {
            const allowedNumbers = Array(to - from + 1)
            .fill()
            .map((empty, index) => index + from)
            .filter(number => !without.includes(number));
        const randomNum = allowedNumbers[Math.floor(Math.random() * allowedNumbers.length)]
        without.push(randomNum)
        return randomNum;
    };

    currentQuestion = getRandomNum(1, questions.length, usedQuestions)
    loadQuestion(currentQuestion, count)

    form.addEventListener("submit", event => {
        event.preventDefault();
        count++

        const selected = getElement('input[name="answer"]:checked');
        if (selected) {
            getElement("#answerAlert").innerText = "";
            if (selected.value == questions[currentQuestion - 1].correct) {
                score++
                localStorage.setItem("score", String(score))
                console.log(score)
            }
            if (count > 10) {
                window.location.href = "results.html";
            }
            currentQuestion = getRandomNum(1, questions.length, usedQuestions)
            loadQuestion(currentQuestion, count)
            form.reset();
        } else {
            getElement("#answerAlert").innerText = "Select an answer!";
        }
    });
};

document.addEventListener("DOMContentLoaded", () =>{
    game();
});