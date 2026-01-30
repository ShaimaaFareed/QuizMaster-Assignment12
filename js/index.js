/**
 * ============================================
 * MAIN ENTRY POINT (index.js)
 * ============================================
 * 
 * This file is the starting point of your application.
 * It handles:
 * - Getting DOM elements
 * - Form validation
 * - Starting the quiz
 * - Loading/error states
 * 
 * DOM ELEMENTS TO GET:
 * - quizOptionsForm: #quizOptions
 * - playerNameInput: #playerName
 * - categoryInput: #categoryMenu
 * - difficultyOptions: #difficultyOptions
 * - questionsNumber: #questionsNumber
 * - startQuizBtn: #startQuiz
 * - questionsContainer: .questions-container
 * 
 * FUNCTIONS TO IMPLEMENT:
 * - showLoading() - Display loading spinner
 * - hideLoading() - Remove loading spinner
 * - showError(message) - Display error card
 * - validateForm() - Check if form is valid
 * - showFormError(message) - Show error on form
 * - resetToStart() - Reset to initial state
 * - startQuiz() - Main function to start quiz
 */



// ============================================
// TODO: Get DOM Element References
// ============================================
// Use document.getElementById() and document.querySelector()


// ============================================
// TODO: Create variable to store current quiz
// ============================================
// let currentQuiz = null;


// ============================================
// TODO: Create showLoading() function
// ============================================
// Set questionsContainer.innerHTML to loading HTML
// See index.html for the HTML structure


// ============================================
// TODO: Create hideLoading() function
// ============================================
// Find and remove the loading overlay


// ============================================
// TODO: Create showError(message) function
// ============================================
// Set questionsContainer.innerHTML to error HTML
// Include the message parameter in the display
// Add click listener to retry button that calls resetToStart()


// ============================================
// TODO: Create validateForm() function
// ============================================
// Return object: { isValid: boolean, error: string | null }
// Check:
// 1. questionsNumber has a value
// 2. Value is >= 1 (minimum questions)
// 3. Value is <= 50 (maximum questions)


// ============================================
// TODO: Create showFormError(message) function
// ============================================
// Create error div with class 'form-error'
// Insert before the start button
// Remove after 3 seconds with fade effect


// ============================================
// TODO: Create resetToStart() function
// ============================================
// 1. Clear questionsContainer
// 2. Reset form values
// 3. Show the form (remove 'hidden' class)
// 4. Set currentQuiz = null


// ============================================
// TODO: Create async startQuiz() function
// ============================================
// This is the main function, called when Start button is clicked
//
// Steps:
// 1. Validate the form
// 2. If not valid, show error and return
// 3. Get form values:
//    - playerName (use 'Player' if empty)
//    - category
//    - difficulty
//    - numberOfQuestions
// 4. Create new Quiz instance
// 5. Hide the form (add 'hidden' class)
// 6. Show loading spinner
// 7. Try to fetch questions:
//    - await currentQuiz.getQuestions()
//    - Hide loading
//    - Check if questions exist
//    - Create first Question and display it
// 8. Catch any errors:
//    - Hide loading
//    - Show error message


// ============================================
// TODO: Add Event Listeners
// ============================================
// 1. startQuizBtn click -> call startQuiz()
// 2. questionsNumber keydown -> if Enter, call startQuiz()













import Quiz from './quiz.js';
import Question from './question.js';

const quizOptionsForm = document.getElementById('quizOptions');
const playerNameInput = document.getElementById('playerName');
const categoryInput = document.getElementById('categoryMenu');
const difficultyInput = document.getElementById('difficultyOptions');
const questionsNumberInput = document.getElementById('questionsNumber');
const startQuizBtn = document.getElementById('startQuiz');
const questionsContainer = document.getElementById('questionsContainer');

let currentQuiz;

function showLoading() {
  questionsContainer.innerHTML = `
    <div class="loading-overlay">
      <div class="loading-spinner"></div>
      <p class="loading-text">Loading Questions...</p>
    </div>
  `;
}

function clearContainer() {
  questionsContainer.innerHTML = '';
}

startQuizBtn.addEventListener('click', async () => {
  const name = playerNameInput.value || "Player";
  const category = categoryInput.value;
  const difficulty = difficultyInput.value;
  const count = questionsNumberInput.value;

  quizOptionsForm.style.display = 'none'; 
  showLoading();

  try {
    currentQuiz = new Quiz(category, difficulty, count, name);
    const questions = await currentQuiz.getQuestions();

    if (questions && questions.length > 0) {
      clearContainer();
      const firstQuestion = new Question(currentQuiz, questionsContainer, onQuizEnd);
      firstQuestion.displayQuestion();

    } else {
      questionsContainer.innerHTML = `
        <div class="game-card error-card text-center text-white">
          <p>No questions found. Try different settings.</p>
          <button onclick="location.reload()" class="btn-play mt-3">Try Again</button>
        </div>`;
    }
  } catch (error) {
    console.error("Fetch Error:", error);
    questionsContainer.innerHTML = `
        <div class="game-card error-card text-center text-white">
          <p>Error loading questions. Check your connection.</p>
          <button onclick="location.reload()" class="btn-play mt-3">Retry</button>
        </div>`;
  }
});

function onQuizEnd() {
  const score = currentQuiz.score; //
  const total = currentQuiz.numberOfQuestions; //
  const playerName = currentQuiz.playerName; //
  const accuracy = Math.round((score / total) * 100);

  let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
  
  leaderboard.push({ name: playerName, score: accuracy });
  
  leaderboard.sort((a, b) => b.score - a.score);
  
  leaderboard = leaderboard.slice(0, 3);
  
  localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));

  const resultHtml = `
    <div class="game-card results-card animate__animated animate__zoomIn text-center">
      <h2 class="results-title">QUIZ COMPLETE!</h2>
      
      <div class="results-user-info mb-3">
        <p class="text-white-50">Great job, <strong>${playerName}</strong>!</p>
      </div>

      <div class="final-score-display my-4">
        <div class="score-main">${score}/${total}</div>
        <div class="accuracy-sub">${accuracy}% Accuracy</div>
      </div>
      
      ${accuracy >= 20 ? `
      <div class="new-record-badge mb-4">
        <i class="fa-solid fa-star"></i> NEW HIGH SCORE!
      </div>` : ''}

      <div class="leaderboard-container mt-4 p-3 text-start">
        <h5 class="leaderboard-header text-center mb-3">
            <i class="fa-solid fa-trophy text-warning"></i> LEADERBOARD
        </h5>
        <div class="leaderboard-list">
          ${leaderboard.map((entry, index) => `
            <div class="leaderboard-row d-flex justify-content-between align-items-center mb-2">
              <span class="rank-name">
                <span class="rank-id">#${index + 1}</span> ${entry.name}
              </span>
              <span class="rank-score">${entry.score}%</span>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="action-buttons mt-4">
        <button class="btn-restart w-100" id="restart-btn">
          <i class="fa-solid fa-rotate-right"></i> PLAY AGAIN
        </button>
      </div>
    </div>
  `;

  questionsContainer.innerHTML = resultHtml;

  document.getElementById('restart-btn').addEventListener('click', () => {
    location.reload(); 
  });
}