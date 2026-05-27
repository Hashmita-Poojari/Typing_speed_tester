const quote = document.getElementById("quote");
const input = document.getElementById("input");
const time = document.getElementById("time");
const wpm = document.getElementById("wpm");
const mistakes = document.getElementById("mistakes");
const restartBtn = document.getElementById("restart");

let timer = 60;
let mistakeCount = 0;
let isTyping = false;
let interval;

const paragraphs = [
    "Programming is the art of telling another human what one wants the computer to do.",
    
    "Success in technology comes from consistent practice and learning from mistakes.",
    
    "Web development combines creativity with problem solving and logical thinking.",
    
    "Typing speed improves when you practice daily with focus and accuracy."
];

function loadParagraph() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    quote.innerText = paragraphs[randomIndex];
}

function startTimer() {
    interval = setInterval(() => {
        if (timer > 0) {
            timer--;
            time.innerText = timer;
            calculateWPM();
        } else {
            clearInterval(interval);
            input.disabled = true;
        }
    }, 1000);
}

function calculateWPM() {
    let wordsTyped = input.value.trim().split(" ").length;
    let calculatedWPM = wordsTyped;

    wpm.innerText = calculatedWPM;
}

input.addEventListener("input", () => {
    if (!isTyping) {
        startTimer();
        isTyping = true;
    }

    let quoteText = quote.innerText;
    let inputText = input.value;

    mistakeCount = 0;

    for (let i = 0; i < inputText.length; i++) {
        if (inputText[i] !== quoteText[i]) {
            mistakeCount++;
        }
    }

    mistakes.innerText = mistakeCount;
});

restartBtn.addEventListener("click", () => {
    clearInterval(interval);

    timer = 60;
    mistakeCount = 0;
    isTyping = false;

    time.innerText = timer;
    wpm.innerText = 0;
    mistakes.innerText = 0;

    input.value = "";
    input.disabled = false;

    loadParagraph();
});

loadParagraph();