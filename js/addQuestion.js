const getElement = selector => document.querySelector(selector);

function addNewQuestion(question) {


    let questions = JSON.parse(localStorage.getItem("newQuestions"))
    if (!questions=== null) {
        questions.push(question)
        localStorage.setItem("newQuestions", JSON.stringify(questions))
    } else {
        questions = []
        questions.push(question)
        localStorage.setItem("newQuestions", JSON.stringify(questions))
    }

}

document.addEventListener("DOMContentLoaded", () =>{
    const form = getElement("#addQuestionForm")

    form.addEventListener("submit", event => {
        event.preventDefault();
        const question = getElement("#newQuestion").value;
        const answers = [
                getElement("#newAnswerA").value,
                getElement("#newAnswerB").value,
                getElement("#newAnswerC").value,
                getElement("#newAnswerD").value
            ]
        const correctAnswer = getElement("#correctAnswer").value;
        const image = getElement("#image").files[0];

        const message = getElement("#submitMessage");
        if (!question) {
            message.innerText = "Enter a question.";
            return;
        }

        if (answers.some(answer => !answer)) {
            message.innerText = "Fill in all four answers.";
            return;
        }

        if (!image) {
            message.innerText = "Select an image.";
            return;
        }
        
        if (!image.type.startsWith("image/")) {
            message.innerText = "Please select an image file.";
            return;
        }

        if (correctAnswer === "") {
            message.innerText = "Select the correct answer.";
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            const fullQuestion = 
                {
                content: question,
                answers: answers,
                correct: Number(correctAnswer),
                image: reader.result
                }
            addNewQuestion(fullQuestion);
            message.innerText = "Question added."
            form.reset();
        }
        reader.readAsDataURL(image)
    });
});