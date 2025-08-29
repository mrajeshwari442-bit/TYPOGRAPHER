const easyTexts = [
    "I love coding and solving so many problems.",
    "Practice makes man perfect in every task.",
    "Typing is fun and very easy to understand.",
    "I enjoy learning new things each and every day.",
    "Typing fast saves a lot precious time.",
    "Keep calm and code every day consistently."
];

const mediumTexts = [
    "Every line of code tells a story—some are elegant. The goal is to write stories that others can read and understand.",
    "When a program crashes, it’s not failure—it’s feedback. Each bug is a breadcrumb leading you to a better solution.",
    "Front-end development blends logic with design. It’s where creativity meets functionality on the screen.",
    "Typing speed matters, but clarity matters more. Clean code saves time for everyone who touches it."
];

const hardTexts = [
    "Typing quickly and accurately is an essential skill in the digital age. It helps students, professionals, and gamers perform better. With enough practice, you can achieve a speed of over 100 words per minute. Accuracy is equally important as speed.",
    "Programming languages are the backbone of computer science. Developers spend hours writing and debugging code. A clear understanding of logic and algorithms makes coding easier. Practice is the only way to master programming.",
    "The internet has connected people across the globe. It provides access to information, communication, and entertainment. However, spending too much time online can reduce productivity. A balanced use of technology is very important."
]; 

const typingText = document.querySelector(".typing-text p")
const inpField = document.querySelector(".wrapper .input-field")
const tryAgainBtn = document.querySelector(".content button")
const timeTag = document.querySelector(".time span b")
const mistakeTag = document.querySelector(".mistake span")
const wpmTag = document.querySelector(".wpm span")
const cpmTag = document.querySelector(".cpm span")
const levelSelect = document.getElementById("levelSelect");
const timeSelect = document.getElementById("timeSelect");



timeSelect.addEventListener("change", () => {
    maxTime = parseInt(timeSelect.value); // Update maxTime based on dropdown
    resetGame(); // Restart game with new time
});


let timer;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = mistakes = isTyping = 0;

function calculationWPM(charCount,mistakes,timeInSeconds){
    if(timeInSeconds === 0)return 0;
    let timeInMinutes = timeInSeconds/60;
    let wpm =((charCount - mistakes)/5)/timeInMinutes;
    return wpm < 0 || !wpm || wpm === Infinity ? 0: Math.round(wpm);
}

function calculateAccuracy(totalTyped, mistakes) {
    if (totalTyped === 0) return 0;
    const correct = totalTyped - mistakes;
    return Math.round((correct / totalTyped) * 100);
}

function loadParagraph() {
    let texts;
    if (levelSelect.value === "easy") {
        texts = easyTexts;
    } else if (levelSelect.value === "medium") {
        texts = mediumTexts;
    } else {
        texts = hardTexts;
    }

    const ranIndex = Math.floor(Math.random() * texts.length);
    typingText.innerHTML = "";
    texts[ranIndex].split("").forEach(char => {
        let span = `<span>${char}</span>`;
        typingText.innerHTML += span;
    });
    typingText.querySelectorAll("span")[0].classList.add("active");
    document.addEventListener("keydown", () => inpField.focus());
    typingText.addEventListener("click", () => inpField.focus());
}

levelSelect.addEventListener("change", resetGame);

function initTyping() {
    let characters = typingText.querySelectorAll("span");
    let typedChar = inpField.value.split("")[charIndex];
    if (charIndex < characters.length - 1 && timeLeft > 0) {
        if (!isTyping) {
            timer = setInterval(initTimer, 1000);
            isTyping = true;
        }
        if (typedChar == null) {
            if (charIndex > 0) {
                charIndex--;
                if (characters[charIndex].classList.contains("incorrect")) {
                    mistakes--;
                    mistakeTag.innerText = mistakes;
                }
                characters[charIndex].classList.remove("correct", "incorrect");
            }
        } else {
            if (characters[charIndex].innerText == typedChar) {
                characters[charIndex].classList.add("correct");
            } else {
                mistakes++;
                characters[charIndex].classList.add("incorrect");
            }
            charIndex++;
        }
        characters.forEach(span => span.classList.remove("active"));
        characters[charIndex].classList.add("active");

        mistakeTag.innerText = mistakes;
        cpmTag.innerText = charIndex - mistakes;

        const accuracyTag = document.querySelector(".accuracy span");
        const accuracy = calculateAccuracy(charIndex, mistakes);
        accuracyTag.innerText = accuracy + "%";

    } else {
        clearInterval(timer);
        inpField.value = "";
    }
}

function initTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeTag.innerText = timeLeft;
        let elapsedTime = maxTime - timeLeft;
        let correctWords = countCorrectWords();
        let timeInMinutes = (elapsedTime === 0) ? 1 : elapsedTime / 60;
        let wpm = Math.round(correctWords / timeInMinutes);
        wpmTag.innerText = wpm;

        cpmTag.innerText = charIndex - mistakes;
    } else {
    clearInterval(timer);

    // ✅ Final WPM calculation using correct word count
        let correctWords = countCorrectWords();
        let timeInMinutes = maxTime / 60;
        let finalWPM = Math.round(correctWords / timeInMinutes);
        wpmTag.innerText = finalWPM;
        alert("Time's up! Your final WPM is: " + finalWPM);
    }
}

function countCorrectWords() {
    const originalText = typingText.innerText.trim();
    const typedText = inpField.value.trim();

    const originalWords = originalText.split(/\s+/);
    const typedWords = typedText.split(/\s+/);

    let correct = 0;
    for (let i = 0; i < typedWords.length; i++) {
        if (typedWords[i] === originalWords[i]) {
            correct++;
        }
    }
    return correct;
}


function resetGame() {
    loadParagraph();
    clearInterval(timer);
    timeLeft = maxTime;
    charIndex = mistakes = isTyping = 0;
    inpField.value = "";
    timeTag.innerText = timeLeft;
    wpmTag.innerText = 0;
    mistakeTag.innerText = 0;
    cpmTag.innerText = 0;
    document.querySelector(".accuracy span").innerText = "0%";
}

loadParagraph();
inpField.addEventListener("input", initTyping);
tryAgainBtn.addEventListener("click", resetGame);