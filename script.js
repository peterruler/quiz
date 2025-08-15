// Quiz Data - Webentwicklungs-Fragen
const quizData = {
    easy: [
        {
            question: "Was bedeutet HTML?",
            answers: [
                "HyperText Markup Language",
                "Home Tool Markup Language", 
                "Hyperlinks and Text Markup Language",
                "High Tech Modern Language"
            ],
            correct: 0
        },
        {
            question: "Welches HTML-Element wird für die größte Überschrift verwendet?",
            answers: ["<h6>", "<h1>", "<header>", "<title>"],
            correct: 1
        },
        {
            question: "Wie bindet man eine externe CSS-Datei in HTML ein?",
            answers: [
                "<css>styles.css</css>",
                "<link rel='stylesheet' href='styles.css'>",
                "<style src='styles.css'>",
                "<stylesheet>styles.css</stylesheet>"
            ],
            correct: 1
        },
        {
            question: "Welche CSS-Eigenschaft ändert die Textfarbe?",
            answers: ["text-color", "font-color", "color", "text-style"],
            correct: 2
        },
        {
            question: "Wie erstellt man einen Kommentar in HTML?",
            answers: [
                "// Dies ist ein Kommentar",
                "/* Dies ist ein Kommentar */",
                "<!-- Dies ist ein Kommentar -->",
                "# Dies ist ein Kommentar"
            ],
            correct: 2
        },
        {
            question: "Was bedeutet CSS?",
            answers: [
                "Computer Style Sheets",
                "Cascading Style Sheets",
                "Creative Style Sheets",
                "Colorful Style Sheets"
            ],
            correct: 1
        },
        {
            question: "Welches Attribut wird verwendet, um einem HTML-Element eine CSS-Klasse zuzuweisen?",
            answers: ["id", "class", "style", "name"],
            correct: 1
        },
        {
            question: "Wie erstellt man einen Link in HTML?",
            answers: [
                "<link href='url'>Text</link>",
                "<a href='url'>Text</a>",
                "<url>Text</url>",
                "<href='url'>Text</href>"
            ],
            correct: 1
        },
        {
            question: "Welches HTML-Element wird für Absätze verwendet?",
            answers: ["<paragraph>", "<p>", "<text>", "<para>"],
            correct: 1
        },
        {
            question: "Wie macht man Text in CSS fett?",
            answers: [
                "font-weight: bold;",
                "text-style: bold;",
                "font-style: bold;",
                "text-weight: bold;"
            ],
            correct: 0
        }
    ],
    medium: [
        {
            question: "Was ist der Unterschied zwischen padding und margin in CSS?",
            answers: [
                "Padding ist außerhalb, margin ist innerhalb des Elements",
                "Padding ist innerhalb, margin ist außerhalb des Elements", 
                "Es gibt keinen Unterschied",
                "Padding ist für Text, margin für Bilder"
            ],
            correct: 1
        },
        {
            question: "Welche JavaScript-Methode fügt ein Element am Ende eines Arrays hinzu?",
            answers: ["append()", "add()", "push()", "insert()"],
            correct: 2
        },
        {
            question: "Was bewirkt 'display: flex' in CSS?",
            answers: [
                "Macht das Element unsichtbar",
                "Erstellt ein flexibles Layout-System",
                "Macht das Element beweglich",
                "Vergrößert das Element"
            ],
            correct: 1
        },
        {
            question: "Wie wählt man alle Elemente mit der Klasse 'header' in CSS aus?",
            answers: ["#header", ".header", "header", "*header"],
            correct: 1
        },
        {
            question: "Was ist das Box-Model in CSS?",
            answers: [
                "Ein Container für Inhalte",
                "Content, Padding, Border, Margin",
                "Eine Art von HTML-Element",
                "Ein JavaScript-Konzept"
            ],
            correct: 1
        },
        {
            question: "Welche JavaScript-Methode wandelt einen String in eine Zahl um?",
            answers: ["parseInt()", "toString()", "valueOf()", "convert()"],
            correct: 0
        },
        {
            question: "Was bedeutet 'responsive Design'?",
            answers: [
                "Schnell ladende Websites",
                "Interaktive Websites",
                "Websites, die sich an verschiedene Bildschirmgrößen anpassen",
                "Websites mit Animationen"
            ],
            correct: 2
        },
        {
            question: "Wie erstellt man eine CSS-Animation?",
            answers: [
                "Mit @animation",
                "Mit @keyframes",
                "Mit animation()",
                "Mit animate()"
            ],
            correct: 1
        },
        {
            question: "Was ist der DOM in JavaScript?",
            answers: [
                "Document Object Model",
                "Dynamic Object Management",
                "Data Object Model",
                "Document Oriented Model"
            ],
            correct: 0
        },
        {
            question: "Welche CSS-Eigenschaft kontrolliert die Stapelreihenfolge von Elementen?",
            answers: ["layer", "stack", "z-index", "position"],
            correct: 2
        }
    ],
    hard: [
        {
            question: "Was ist Closure in JavaScript?",
            answers: [
                "Eine Funktion, die Zugriff auf äußere Variablen hat",
                "Eine geschlossene Schleife",
                "Ein Ende eines Codes",
                "Eine Art von Objekt"
            ],
            correct: 0
        },
        {
            question: "Was bewirkt 'use strict' in JavaScript?",
            answers: [
                "Macht JavaScript langsamer",
                "Aktiviert den strengen Modus mit strengerer Fehlererkennung",
                "Macht JavaScript sicherer vor Hackern",
                "Komprimiert den Code"
            ],
            correct: 1
        },
        {
            question: "Was ist der Unterschied zwischen '==' und '===' in JavaScript?",
            answers: [
                "Kein Unterschied",
                "=== prüft auch den Datentyp, == nicht",
                "== ist schneller als ===",
                "=== ist veraltet"
            ],
            correct: 1
        },
        {
            question: "Was ist Event Bubbling in JavaScript?",
            answers: [
                "Events werden vom Kind zum Eltern-Element weitergegeben",
                "Events werden gelöscht",
                "Events werden dupliziert",
                "Events werden in einer Blase gespeichert"
            ],
            correct: 0
        },
        {
            question: "Was ist der Virtual DOM?",
            answers: [
                "Ein Browser-Feature",
                "Eine JavaScript-Kopie des DOM für bessere Performance",
                "Ein HTML-Element",
                "Eine CSS-Eigenschaft"
            ],
            correct: 1
        },
        {
            question: "Was sind CSS Grid und Flexbox?",
            answers: [
                "Beide sind identisch",
                "Grid für 2D-Layouts, Flexbox für 1D-Layouts",
                "Grid ist veraltet",
                "Flexbox ist nur für Mobile"
            ],
            correct: 1
        },
        {
            question: "Was ist Hoisting in JavaScript?",
            answers: [
                "Eine Fehlerbehandlung",
                "Variablen- und Funktionsdeklarationen werden nach oben 'gehoben'",
                "Eine Art von Loop",
                "Ein Debugging-Tool"
            ],
            correct: 1
        },
        {
            question: "Was ist ein Promise in JavaScript?",
            answers: [
                "Eine Garantie für Code-Ausführung",
                "Ein Objekt für asynchrone Operationen",
                "Eine Art von Funktion",
                "Ein Datentyp"
            ],
            correct: 1
        },
        {
            question: "Was bedeutet 'Progressive Web App' (PWA)?",
            answers: [
                "Eine langsam ladende App",
                "Eine Web-App mit App-ähnlichen Features",
                "Eine Art von Browser",
                "Ein Framework"
            ],
            correct: 1
        },
        {
            question: "Was ist der Unterschied zwischen Local Storage und Session Storage?",
            answers: [
                "Kein Unterschied",
                "Local Storage bleibt bestehen, Session Storage wird beim Tab-Schließen gelöscht",
                "Session Storage ist größer",
                "Local Storage ist sicherer"
            ],
            correct: 1
        }
    ]
};

// Quiz State Management
class QuizApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.timer = null;
        this.difficulty = 'easy';
        this.questions = [];
        this.userAnswers = [];
        this.startTime = null;
        this.endTime = null;
        
        this.initializeElements();
        this.bindEvents();
        this.showScreen('start-screen');
    }

    initializeElements() {
        // Screen elements
        this.startScreen = document.getElementById('start-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultScreen = document.getElementById('result-screen');
        this.reviewScreen = document.getElementById('review-screen');

        // Button elements
        this.startBtn = document.getElementById('start-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.reviewBtn = document.getElementById('review-btn');
        this.backToResultBtn = document.getElementById('back-to-result-btn');
        this.newQuizBtn = document.getElementById('new-quiz-btn');

        // Quiz elements
        this.questionText = document.getElementById('question-text');
        this.answersContainer = document.getElementById('answers-container');
        this.progressFill = document.getElementById('progress');
        this.questionCounter = document.getElementById('question-counter');
        this.timerElement = document.getElementById('timer');

        // Result elements
        this.finalScore = document.getElementById('final-score');
        this.totalScore = document.getElementById('total-score');
        this.scoreMessage = document.getElementById('score-message');
        this.correctCount = document.getElementById('correct-count');
        this.wrongCount = document.getElementById('wrong-count');
        this.totalTime = document.getElementById('total-time');

        // Review elements
        this.reviewContainer = document.getElementById('review-container');
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.restartBtn.addEventListener('click', () => this.restartQuiz());
        this.reviewBtn.addEventListener('click', () => this.showReview());
        this.backToResultBtn.addEventListener('click', () => this.showScreen('result-screen'));
        this.newQuizBtn.addEventListener('click', () => this.restartQuiz());

        // Difficulty selection
        document.querySelectorAll('input[name="difficulty"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.difficulty = e.target.value;
                document.getElementById('total-questions').textContent = quizData[this.difficulty].length;
            });
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    startQuiz() {
        this.questions = [...quizData[this.difficulty]];
        this.shuffleArray(this.questions);
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.startTime = new Date();
        
        this.showScreen('quiz-screen');
        this.loadQuestion();
        this.startTimer();
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    loadQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        this.questionText.textContent = question.question;
        
        this.answersContainer.innerHTML = '';
        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-option';
            button.textContent = answer;
            button.addEventListener('click', () => this.selectAnswer(index, button));
            this.answersContainer.appendChild(button);
        });

        this.updateProgress();
        this.nextBtn.disabled = true;
        this.resetTimer();
    }

    selectAnswer(selectedIndex, buttonElement) {
        // Disable all answer buttons
        document.querySelectorAll('.answer-option').forEach(btn => {
            btn.classList.add('disabled');
            btn.style.pointerEvents = 'none';
        });

        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = selectedIndex === question.correct;

        // Store user answer
        this.userAnswers[this.currentQuestionIndex] = {
            questionIndex: this.currentQuestionIndex,
            selectedAnswer: selectedIndex,
            correctAnswer: question.correct,
            isCorrect: isCorrect,
            timeLeft: this.timeLeft
        };

        // Show correct/incorrect styling
        buttonElement.classList.add('selected');
        
        setTimeout(() => {
            document.querySelectorAll('.answer-option').forEach((btn, index) => {
                if (index === question.correct) {
                    btn.classList.add('correct');
                } else if (index === selectedIndex && !isCorrect) {
                    btn.classList.add('incorrect');
                }
            });

            if (isCorrect) {
                this.score++;
            }

            this.nextBtn.disabled = false;
            this.stopTimer();
        }, 500);
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        
        if (this.currentQuestionIndex < this.questions.length) {
            this.loadQuestion();
            this.startTimer();
        } else {
            this.endQuiz();
        }
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        this.progressFill.style.width = progress + '%';
        this.questionCounter.textContent = `${this.currentQuestionIndex + 1} / ${this.questions.length}`;
    }

    startTimer() {
        this.timeLeft = 30;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 10) {
                this.timerElement.classList.add('warning');
            }
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    resetTimer() {
        this.timerElement.classList.remove('warning');
    }

    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        this.timerElement.classList.remove('warning');
    }

    updateTimerDisplay() {
        this.timerElement.textContent = this.timeLeft + 's';
    }

    timeUp() {
        // Auto-select no answer (incorrect)
        this.userAnswers[this.currentQuestionIndex] = {
            questionIndex: this.currentQuestionIndex,
            selectedAnswer: -1, // No answer selected
            correctAnswer: this.questions[this.currentQuestionIndex].correct,
            isCorrect: false,
            timeLeft: 0
        };

        // Highlight correct answer
        document.querySelectorAll('.answer-option').forEach((btn, index) => {
            btn.classList.add('disabled');
            btn.style.pointerEvents = 'none';
            
            if (index === this.questions[this.currentQuestionIndex].correct) {
                btn.classList.add('correct');
            }
        });

        this.nextBtn.disabled = false;
        this.stopTimer();
    }

    endQuiz() {
        this.endTime = new Date();
        this.showResults();
    }

    showResults() {
        this.showScreen('result-screen');
        
        const correctAnswers = this.userAnswers.filter(answer => answer.isCorrect).length;
        const wrongAnswers = this.questions.length - correctAnswers;
        const percentage = Math.round((correctAnswers / this.questions.length) * 100);
        const timeSpent = Math.floor((this.endTime - this.startTime) / 1000);
        const minutes = Math.floor(timeSpent / 60);
        const seconds = timeSpent % 60;

        // Update result display
        this.finalScore.textContent = correctAnswers;
        this.totalScore.textContent = this.questions.length;
        this.correctCount.textContent = correctAnswers;
        this.wrongCount.textContent = wrongAnswers;
        this.totalTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;

        // Set score message and styling
        let message = '';
        let messageClass = '';
        
        if (percentage >= 90) {
            message = '🎉 Ausgezeichnet! Du bist ein Webentwicklungs-Experte!';
            messageClass = 'excellent';
        } else if (percentage >= 70) {
            message = '👏 Sehr gut! Du kennst dich gut aus!';
            messageClass = 'good';
        } else if (percentage >= 50) {
            message = '👍 Nicht schlecht! Weiter so!';
            messageClass = 'average';
        } else {
            message = '💪 Übung macht den Meister! Versuch es nochmal!';
            messageClass = 'poor';
        }

        this.scoreMessage.textContent = message;
        this.scoreMessage.className = `score-message ${messageClass}`;
    }

    showReview() {
        this.showScreen('review-screen');
        this.reviewContainer.innerHTML = '';

        this.questions.forEach((question, index) => {
            const userAnswer = this.userAnswers[index];
            const reviewItem = document.createElement('div');
            reviewItem.className = 'review-item';

            const isCorrect = userAnswer.isCorrect;
            const statusClass = isCorrect ? 'correct' : 'incorrect';
            const statusText = isCorrect ? 'Richtig' : 'Falsch';

            reviewItem.innerHTML = `
                <div class="review-question">
                    Frage ${index + 1}: ${question.question}
                    <span class="review-status ${statusClass}">${statusText}</span>
                </div>
                <div class="review-answer ${userAnswer.selectedAnswer === -1 ? 'user-incorrect' : (isCorrect ? 'user-correct' : 'user-incorrect')}">
                    <strong>Deine Antwort:</strong> ${userAnswer.selectedAnswer === -1 ? 'Keine Antwort (Zeit abgelaufen)' : question.answers[userAnswer.selectedAnswer]}
                </div>
                <div class="review-answer correct-answer">
                    <strong>Richtige Antwort:</strong> ${question.answers[question.correct]}
                </div>
            `;

            this.reviewContainer.appendChild(reviewItem);
        });
    }

    restartQuiz() {
        this.stopTimer();
        this.showScreen('start-screen');
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});
