const getElement = selector => document.querySelector(selector);

function getScore() {
    const score = localStorage.getItem("score")
    getElement("#finalScore").innerText = `${score}/10`
    localStorage.removeItem("score")
};

document.addEventListener("DOMContentLoaded", () =>{
    getScore();
});