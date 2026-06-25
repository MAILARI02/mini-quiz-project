const quizData = [
{
question: "What does HTML stand for?",
options: [
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Transfer Markup Language",
"Home Tool Markup Language"
],
answer: "Hyper Text Markup Language"
},
{
question: "Which language is used for styling web pages?",
options: ["HTML", "JQuery", "CSS", "XML"],
answer: "CSS"
},
{
question: "Which language is used for DOM manipulation?",
options: ["Python", "Java", "JavaScript", "C"],
answer: "JavaScript"
}
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
    const q = quizData[currentQuestion];

    questionEl.innerHTML = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.classList.add("option");
        btn.innerText = option;

        btn.onclick = () => {
            if(option === q.answer){
                score++;
            }

            Array.from(optionsEl.children).forEach(
                child => child.disabled = true
            );
        };

        optionsEl.appendChild(btn);
    });
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if(currentQuestion < quizData.length){
        loadQuestion();
    } else {
        questionEl.innerHTML = "";
        optionsEl.innerHTML = "";
        nextBtn.style.display = "none";

        resultEl.innerHTML =
        `Your Score: ${score}/${quizData.length}`;
    }
});

loadQuestion();