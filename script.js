let quiz = [
    {
        q: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "None"
        ],
        answer: 0
    },
    {
        q: "CSS is used for?",
        options: ["Logic", "Styling", "Database", "Server"],
        answer: 1
    },
    {
        q: "JavaScript is?",
        options: [
            "Markup language",
            "Styling language",
            "Programming language",
            "None"
        ],
        answer: 2
    },
    {
        q:"what is HTML used for?",
        options:[
            "styling web pages",
            "Programming logic",
            "Database management",                          
            "Creating web page structure",
            ,

     ],
     answer:3
    },
];

let index = 0;
let score = 0;
let time = 10;
let timer;

function loadQuestion() {
    clearInterval(timer);
    time = 10;
    document.getElementById("timer").innerText = "Time: " + time;

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "Time: " + time;
        if (time === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);

    document.getElementById("question").innerText = quiz[index].q;

    quiz[index].options.forEach((opt, i) => {
        let btn = document.getElementById("opt" + i);
        btn.innerText = opt;
        btn.className = "opt";
        btn.disabled = false;
    });

    document.getElementById("nextBtn").style.display = "none";
}

function checkAnswer(option) {
    clearInterval(timer);
    let correct = quiz[index].answer;

    let selectedBtn = document.getElementById("opt" + option);
    let correctBtn = document.getElementById("opt" + correct);

    if (option === correct) {
        score++;
        selectedBtn.classList.add("correct");
    } else {
        selectedBtn.classList.add("wrong");
        correctBtn.classList.add("correct");
    }

    document.querySelectorAll(".opt").forEach(btn => btn.disabled = true);
    document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
    index++;
    if (index < quiz.length) {
        loadQuestion();
    } else {
        document.querySelector(".quiz-box").innerHTML = `
            <h2>Quiz Finished 🎉</h2>
            <h3>Your Score: ${score} / ${quiz.length}</h4>
            <button  class="restart" onclick="location.reload()">Restart Quiz</button>`;
    }
}

loadQuestion();