/**
 * ============================================
 * QUESTION CLASS
 * ============================================
 * 
 * This class handles displaying and interacting with a single question.
 * 
 * PROPERTIES TO CREATE:
 * - quiz (Quiz) - Reference to the Quiz instance
 * - container (HTMLElement) - DOM element to render into
 * - onQuizEnd (Function) - Callback when quiz ends
 * - questionData (object) - Current question from quiz.getCurrentQuestion()
 * - index (number) - Current question index
 * - question (string) - The decoded question text
 * - correctAnswer (string) - The decoded correct answer
 * - category (string) - The decoded category name
 * - wrongAnswers (array) - Decoded incorrect answers
 * - allAnswers (array) - Shuffled array of all answers
 * - answered (boolean) - Has user answered? Starts false
 * - timerInterval (number) - The setInterval ID
 * - timeRemaining (number) - Seconds left, starts at 30 seconds
 * 
 * METHODS TO IMPLEMENT:
 * - constructor(quiz, container, onQuizEnd)
 * - decodeHtml(html) - Decode HTML entities like &amp;
 * - shuffleAnswers() - Shuffle answers randomly
 * - getProgress() - Calculate progress percentage
 * - displayQuestion() - Render the question HTML
 * - addEventListeners() - Add click handlers to answers
 * - removeEventListeners() - Cleanup handlers
 * - startTimer() - Start countdown
 * - stopTimer() - Stop countdown
 * - handleTimeUp() - When timer reaches 0
 * - checkAnswer(choiceElement) - Check if answer is correct
 * - highlightCorrectAnswer() - Show correct answer
 * - getNextQuestion() - Load next or show results
 * - animateQuestion(duration) - Transition to next
 * 
 * HTML ENTITIES:
 * The API returns text with HTML entities like:
 * - &amp; should become &
 * - &quot; should become "
 * - &#039; should become '
 * 
 * Use this trick to decode:
 * const doc = new DOMParser().parseFromString(html, 'text/html');
 * return doc.documentElement.textContent;
 * 
 * SHUFFLE ALGORITHM (Fisher-Yates):
 * for (let i = array.length - 1; i > 0; i--) {
 *   const j = Math.floor(Math.random() * (i + 1));
 *   [array[i], array[j]] = [array[j], array[i]];
 * }
 */



// export default class Question {
  
  // TODO: Create constructor(quiz, container, onQuizEnd)
  // 1. Store the three parameters
  // 2. Get question data: this.questionData = quiz.getCurrentQuestion()
  // 3. Store index: this.index = quiz.currentQuestionIndex
  // 4. Decode and store: question, correctAnswer, category
  // 5. Decode wrong answers (use .map())
  // 6. Shuffle all answers
  // 7. Initialize: answered = false, timerInterval = null, timeRemaining
  
  
  // TODO: Create decodeHtml(html) method
  // Use DOMParser to decode HTML entities
  
  
  // TODO: Create shuffleAnswers() method
  // 1. Combine wrongAnswers and correctAnswer into one array
  // 2. Shuffle using Fisher-Yates algorithm
  // 3. Return shuffled array
  
  
  // TODO: Create getProgress() method
  // Calculate: ((index + 1) / quiz.numberOfQuestions) * 100
  // Round to whole number
  
  
  // TODO: Create displayQuestion() method
  // 1. Create HTML string for the question card
  //    (See index.html for the structure to use)
  // 2. Use template literals with ${} for dynamic data
  // 3. Set this.container.innerHTML = yourHTML
  // 4. Call this.addEventListeners()
  // 5. Call this.startTimer()
  
  
  // TODO: Create addEventListeners() method
  // 1. Get all answer buttons: document.querySelectorAll('.answer-btn')
  // 2. Add click event to each: call this.checkAnswer(button)
  // 3. Add keyboard support: listen for keys 1-4
  //    Valid keys are: ['1', '2', '3', '4']
  
  
  // TODO: Create removeEventListeners() method
  // Remove any keyboard listeners you added
  
  
  // TODO: Create startTimer() method
  // 1. Get timer display element
  // 2. Use setInterval to run every 1000ms (1 second)
  // 3. Decrement timeRemaining
  // 4. Update the display
  // 5. If timeRemaining <= 10 seconds, add 'warning' class
  // 6. If timeRemaining <= 0, call stopTimer() and handleTimeUp()
  
  
  // TODO: Create stopTimer() method
  // Use clearInterval(this.timerInterval)
  
  
  // TODO: Create handleTimeUp() method
  // 1. Set answered = true
  // 2. Call removeEventListeners()
  // 3. Show correct answer (add 'correct' class)
  // 4. Show "TIME'S UP!" message
  // 5. Call animateQuestion() after a delay
  
  
  // TODO: Create checkAnswer(choiceElement) method
  // 1. If already answered, return early
  // 2. Set answered = true
  // 3. Stop the timer
  // 4. Get selected answer from data-answer attribute
  // 5. Compare with correctAnswer (case insensitive)
  // 6. If correct: add 'correct' class, call quiz.incrementScore()
  // 7. If wrong: add 'wrong' class, call highlightCorrectAnswer()
  // 8. Disable other buttons (add 'disabled' class)
  // 9. Call animateQuestion()
  
  
  // TODO: Create highlightCorrectAnswer() method
  // Find the button with correct answer and add 'correct-reveal' class
  
  
  // TODO: Create getNextQuestion() method
  // 1. Call quiz.nextQuestion()
  // 2. If returns true: create new Question and display it
  // 3. If returns false: show results using quiz.endQuiz()
  //    Also add click listener to Play Again button
  
  
  // TODO: Create animateQuestion(duration) method
  // 1. Wait for 1500ms (transition delay)
  // 2. Add 'exit' class to question card
  // 3. Wait for duration
  // 4. Call getNextQuestion()
  
// }













export default class Question {
  constructor(quiz, container, onQuizEnd) {
    this.quiz = quiz;
    this.container = container;
    this.onQuizEnd = onQuizEnd;

    this.questionData = quiz.getCurrentQuestion();
    this.question = this.decodeHtml(this.questionData.question);
    this.correctAnswer = this.decodeHtml(this.questionData.correct_answer);

    this.allAnswers = this.shuffleAnswers([
      this.questionData.correct_answer,
      ...this.questionData.incorrect_answers,
    ]);

    this.answered = false;
    this.timerInterval = null;


    this.correctSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3');
    this.wrongSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2021/2021-preview.mp3');
  }

  decodeHtml(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.documentElement.textContent;
  }

  shuffleAnswers(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  displayQuestion() {
    const currentNum = this.quiz.currentQuestionIndex + 1;
    const totalNum = this.quiz.numberOfQuestions;
    const progressPercent = (currentNum / totalNum) * 100;

    this.container.innerHTML = `
      <div class="game-card question-card animate__animated animate__fadeIn">
        
        <div class="xp-bar-container">
          <div class="xp-bar-header">
            <span class="xp-label"><i class="fa-solid fa-bolt"></i> PROGRESS</span>
            <span class="xp-value">Question ${currentNum}/${totalNum}</span>
          </div>
          <div class="xp-bar">
            <div class="xp-bar-fill" style="width: ${progressPercent}%"></div>
          </div>
        </div>

        <div class="stats-row">
          <div class="stat-badge category">
            <i class="fa-solid fa-bookmark"></i>
            <span>${this.questionData.category}</span>
          </div>
          <div class="stat-badge difficulty ${this.questionData.difficulty.toLowerCase()}">
            <i class="fa-solid fa-face-smile"></i>
            <span>${this.questionData.difficulty}</span>
          </div>
          <div class="stat-badge timer">
            <i class="fa-solid fa-stopwatch"></i>
            <span class="timer-value">15</span>s
          </div>
          <div class="stat-badge score-top">
             <i class="fa-solid fa-gamepad"></i>
             <span>${this.quiz.score}/${totalNum}</span>
          </div>
        </div>

        <h2 class="question-text">${this.question}</h2>

        <div class="answers-grid">
          ${this.allAnswers.map((answer, i) => `
            <button class="answer-btn" data-answer="${this.decodeHtml(answer)}">
              <span class="answer-key">${i + 1}</span>
              <span class="answer-text">${this.decodeHtml(answer)}</span>
            </button>
          `).join('')}
        </div>

        <p class="keyboard-hint">
          <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
        </p>

        <div class="score-panel">
          <div class="score-item">
            <div class="score-item-label">SCORE</div>
            <div class="score-item-value">${this.quiz.score}</div>
          </div>
        </div>
      </div>
    `;

    this.addEventListeners();
    this.startTimer();
  }

  startTimer() {
    let timeLeft = 15;
    const timerValueEl = this.container.querySelector(".timer-value");
    const timerBadgeEl = this.container.querySelector(".stat-badge.timer");

    this.timerInterval = setInterval(() => {
      timeLeft--;
      if (timerValueEl) timerValueEl.textContent = timeLeft;

      if (timeLeft <= 5 && timerBadgeEl) {
        timerBadgeEl.classList.add("warning");
      }

      if (timeLeft <= 0) {
        clearInterval(this.timerInterval);
        this.handleAnswer(null); 
      }
    }, 1000);
  }

  addEventListeners() {
    const buttons = this.container.querySelectorAll(".answer-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => this.handleAnswer(btn));
    });

    this.keyboardHandler = (e) => {
      if (e.key >= '1' && e.key <= '4') {
        const index = parseInt(e.key) - 1;
        if (buttons[index]) this.handleAnswer(buttons[index]);
      }
    };
    window.addEventListener("keydown", this.keyboardHandler);
  }

  handleAnswer(selectedBtn) {
    if (this.answered) return;
    this.answered = true;

    clearInterval(this.timerInterval);
    window.removeEventListener("keydown", this.keyboardHandler);

    const correctAnswer = this.correctAnswer;
    const buttons = this.container.querySelectorAll(".answer-btn");

    if (selectedBtn) {
      const userAnswer = selectedBtn.dataset.answer;

      if (userAnswer === correctAnswer) {
        selectedBtn.classList.add("correct");
        this.quiz.score++;
        this.correctSound.play(); 
      } else {
        selectedBtn.classList.add("wrong");
        this.wrongSound.play(); 
        
        buttons.forEach(btn => {
          if (btn.dataset.answer === correctAnswer) btn.classList.add("correct-reveal");
        });
      }
    } else {
      this.wrongSound.play(); 
      buttons.forEach(btn => {
        if (btn.dataset.answer === correctAnswer) btn.classList.add("correct-reveal");
        btn.classList.add("disabled");
      });
    }

    setTimeout(() => this.nextStep(), 1500);
  }

  nextStep() {
    if (this.quiz.nextQuestion()) {
      const nextQuestion = new Question(this.quiz, this.container, this.onQuizEnd);
      nextQuestion.displayQuestion();
    } else {
      this.onQuizEnd();
    }
  }
}