/**
 * EnergyAware - Interactive Quizzes and Lessons
 * Educational quizzes with scoring and progress tracking
 */

class QuizzesPage {
  constructor() {
    this.currentQuiz = null;
    this.currentQuestionIndex = 0;
    this.userAnswers = [];
    this.quizScore = 0;
    this.quizStartTime = null;
    this.currentCategory = 'all';
    this.quizzes = [];
    this.init();
  }

  async init() {
    await this.loadQuizzes();
    this.render();
  }

  async loadQuizzes() {
    try {
      const response = await dataManager.getQuizzes(this.currentCategory);
      this.quizzes = response.quizzes || [];
    } catch (error) {
      console.error('Error loading quizzes:', error);
      this.quizzes = this.getMockQuizzes();
    }
  }

  render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container py-5">
        <!-- Header -->
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h1 class="display-5 fw-bold text-energy-primary mb-3">
              <i class="bi bi-question-circle-fill me-3"></i>
              Quizzes & Lessons
            </h1>
            <p class="lead text-muted">
              Test your knowledge and learn about energy conservation through interactive quizzes
            </p>
          </div>
        </div>

        <!-- Category Filter -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="d-flex flex-wrap gap-2 justify-content-center">
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'all' ? 'active' : ''}" 
                      onclick="quizzesPage.filterByCategory('all')">
                <i class="bi bi-grid me-2"></i>All Quizzes
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'general' ? 'active' : ''}" 
                      onclick="quizzesPage.filterByCategory('general')">
                <i class="bi bi-lightning me-2"></i>Energy Basics
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'home' ? 'active' : ''}" 
                      onclick="quizzesPage.filterByCategory('home')">
                <i class="bi bi-house me-2"></i>Home Energy
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'transportation' ? 'active' : ''}" 
                      onclick="quizzesPage.filterByCategory('transportation')">
                <i class="bi bi-car-front me-2"></i>Transportation
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'renewables' ? 'active' : ''}" 
                      onclick="quizzesPage.filterByCategory('renewables')">
                <i class="bi bi-leaf me-2"></i>Renewables
              </button>
            </div>
          </div>
        </div>

        <!-- Quiz Grid -->
        <div class="row g-4" id="quiz-grid">
          ${this.renderQuizGrid()}
        </div>

        <!-- Quick Start Section -->
        <div class="row mt-5">
          <div class="col-12">
            <div class="energy-card p-4 text-center">
              <h3 class="text-energy-primary mb-3">Ready for a Challenge?</h3>
              <p class="text-muted mb-4">
                Take our comprehensive energy knowledge quiz and see how much you know about sustainable living!
              </p>
              <button class="btn btn-primary btn-lg interactive-btn" onclick="quizzesPage.startQuickQuiz()">
                <i class="bi bi-play-circle me-2"></i>Start Quick Quiz
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Quiz Modal -->
      <div class="modal fade" id="quizModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="quizModalTitle">Quiz Title</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="quizModalBody">
              <!-- Quiz content will be loaded here -->
            </div>
            <div class="modal-footer">
              <div id="quiz-progress" class="flex-grow-1">
                <div class="progress mb-2">
                  <div class="progress-bar" role="progressbar" style="width: 0%"></div>
                </div>
                <small class="text-muted">Question 1 of 10</small>
              </div>
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Exit Quiz</button>
              <button type="button" class="btn btn-primary" id="next-question-btn" onclick="quizzesPage.nextQuestion()">Next Question</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Quiz Results Modal -->
      <div class="modal fade" id="quizResultsModal" tabindex="-1">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Quiz Complete!</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body text-center">
              <div id="quiz-results-content">
                <!-- Results will be loaded here -->
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline-primary" onclick="quizzesPage.shareResults()">
                <i class="bi bi-share me-2"></i>Share Results
              </button>
              <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderQuizGrid() {
    if (this.quizzes.length === 0) {
      return `
        <div class="col-12 text-center py-5">
          <i class="bi bi-search display-1 text-muted mb-3"></i>
          <h4 class="text-muted">No quizzes found</h4>
          <p class="text-muted">Try selecting a different category or check back later for new quizzes.</p>
        </div>
      `;
    }

    return this.quizzes.map(quiz => `
      <div class="col-md-6 col-lg-4">
        <div class="energy-card h-100" onclick="quizzesPage.startQuiz('${quiz.id}')">
          <div class="card-body p-4">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <span class="education-category">${this.getCategoryDisplayName(quiz.category)}</span>
              <small class="text-muted">${quiz.questions} questions</small>
            </div>
            <h5 class="card-title">${quiz.title}</h5>
            <p class="card-text text-muted">${quiz.description}</p>
            <div class="d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <i class="bi bi-star-fill text-warning me-1"></i>
                <small class="text-muted">${this.getDifficultyLevel(quiz.difficulty)}</small>
              </div>
              <i class="bi bi-arrow-right text-primary"></i>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  getCategoryDisplayName(category) {
    const names = {
      'general': 'Energy Basics',
      'home': 'Home Energy',
      'transportation': 'Transportation',
      'renewables': 'Renewables',
      'policy': 'Policy & Impact'
    };
    return names[category] || category;
  }

  getDifficultyLevel(difficulty) {
    const levels = {
      'easy': 'Beginner',
      'medium': 'Intermediate',
      'hard': 'Advanced'
    };
    return levels[difficulty] || 'Beginner';
  }

  async filterByCategory(category) {
    this.currentCategory = category;
    await this.loadQuizzes();
    this.render();
  }

  startQuiz(quizId) {
    const quiz = this.quizzes.find(q => q.id === quizId);
    if (!quiz) {
      app.showAlert('Quiz not found', 'danger');
      return;
    }

    this.currentQuiz = quiz;
    this.currentQuestionIndex = 0;
    this.userAnswers = [];
    this.quizScore = 0;
    this.quizStartTime = new Date();

    this.loadQuizQuestion();
    
    const modal = new bootstrap.Modal(document.getElementById('quizModal'));
    modal.show();
  }

  startQuickQuiz() {
    // Start with the first available quiz
    if (this.quizzes.length > 0) {
      this.startQuiz(this.quizzes[0].id);
    } else {
      app.showAlert('No quizzes available', 'warning');
    }
  }

  loadQuizQuestion() {
    if (!this.currentQuiz || !this.currentQuiz.questions) {
      app.showAlert('Quiz questions not available', 'danger');
      return;
    }

    const question = this.currentQuiz.questions[this.currentQuestionIndex];
    if (!question) {
      this.finishQuiz();
      return;
    }

    document.getElementById('quizModalTitle').textContent = this.currentQuiz.title;
    document.getElementById('quizModalBody').innerHTML = this.renderQuestion(question);
    
    // Update progress
    const progress = ((this.currentQuestionIndex + 1) / this.currentQuiz.questions.length) * 100;
    document.querySelector('#quiz-progress .progress-bar').style.width = `${progress}%`;
    document.querySelector('#quiz-progress small').textContent = 
      `Question ${this.currentQuestionIndex + 1} of ${this.currentQuiz.questions.length}`;

    // Update next button
    const nextBtn = document.getElementById('next-question-btn');
    if (this.currentQuestionIndex === this.currentQuiz.questions.length - 1) {
      nextBtn.textContent = 'Finish Quiz';
    } else {
      nextBtn.textContent = 'Next Question';
    }
  }

  renderQuestion(question) {
    return `
      <div class="quiz-question">
        <h5 class="mb-4">${question.question}</h5>
        
        ${question.image ? `
          <div class="text-center mb-4">
            <img src="${question.image}" class="img-fluid rounded" alt="Question image" style="max-height: 200px;">
          </div>
        ` : ''}
        
        <div class="quiz-options">
          ${question.options.map((option, index) => `
            <div class="quiz-option" onclick="quizzesPage.selectAnswer(${index})" data-option="${index}">
              <div class="d-flex align-items-center">
                <span class="option-letter me-3">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
              </div>
            </div>
          `).join('')}
        </div>
        
        ${question.explanation ? `
          <div class="mt-4 p-3 bg-light rounded" style="display: none;" id="explanation">
            <h6><i class="bi bi-lightbulb me-2"></i>Explanation:</h6>
            <p class="mb-0">${question.explanation}</p>
          </div>
        ` : ''}
      </div>
    `;
  }

  selectAnswer(optionIndex) {
    // Remove previous selection
    document.querySelectorAll('.quiz-option').forEach(option => {
      option.classList.remove('selected');
    });

    // Add selection to clicked option
    const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
    if (selectedOption) {
      selectedOption.classList.add('selected');
    }

    // Store the answer
    this.userAnswers[this.currentQuestionIndex] = optionIndex;

    // Show explanation if available
    const explanation = document.getElementById('explanation');
    if (explanation) {
      explanation.style.display = 'block';
    }
  }

  nextQuestion() {
    if (this.userAnswers[this.currentQuestionIndex] === undefined) {
      app.showAlert('Please select an answer before continuing', 'warning');
      return;
    }

    // Check if answer is correct
    const question = this.currentQuiz.questions[this.currentQuestionIndex];
    if (this.userAnswers[this.currentQuestionIndex] === question.correctAnswer) {
      this.quizScore++;
    }

    this.currentQuestionIndex++;

    if (this.currentQuestionIndex >= this.currentQuiz.questions.length) {
      this.finishQuiz();
    } else {
      this.loadQuizQuestion();
    }
  }

  finishQuiz() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('quizModal'));
    modal.hide();

    // Calculate final score
    const percentage = Math.round((this.quizScore / this.currentQuiz.questions.length) * 100);
    const timeSpent = Math.round((new Date() - this.quizStartTime) / 1000 / 60); // minutes

    // Show results
    this.showQuizResults(percentage, timeSpent);

    // Save quiz result if user is logged in
    if (app.isAuthenticated) {
      this.saveQuizResult(percentage);
    }
  }

  showQuizResults(percentage, timeSpent) {
    const resultsContent = document.getElementById('quiz-results-content');
    
    let scoreClass = 'text-danger';
    let scoreMessage = 'Keep learning!';
    let scoreIcon = 'bi-emoji-frown';
    
    if (percentage >= 90) {
      scoreClass = 'text-success';
      scoreMessage = 'Excellent work!';
      scoreIcon = 'bi-emoji-laughing';
    } else if (percentage >= 80) {
      scoreClass = 'text-success';
      scoreMessage = 'Great job!';
      scoreIcon = 'bi-emoji-smile';
    } else if (percentage >= 70) {
      scoreClass = 'text-warning';
      scoreMessage = 'Good effort!';
      scoreIcon = 'bi-emoji-neutral';
    } else if (percentage >= 60) {
      scoreClass = 'text-warning';
      scoreMessage = 'Not bad!';
      scoreIcon = 'bi-emoji-neutral';
    }

    resultsContent.innerHTML = `
      <div class="mb-4">
        <i class="${scoreIcon} display-1 ${scoreClass}"></i>
      </div>
      
      <h3 class="${scoreClass} mb-3">${scoreMessage}</h3>
      
      <div class="row g-3 mb-4">
        <div class="col-6">
          <div class="energy-card p-3 text-center">
            <h4 class="text-primary mb-1">${percentage}%</h4>
            <small class="text-muted">Score</small>
          </div>
        </div>
        <div class="col-6">
          <div class="energy-card p-3 text-center">
            <h4 class="text-info mb-1">${this.quizScore}/${this.currentQuiz.questions.length}</h4>
            <small class="text-muted">Correct</small>
          </div>
        </div>
      </div>
      
      <div class="energy-card p-3 text-center mb-4">
        <h6 class="text-muted mb-1">Time Spent</h6>
        <h5 class="text-success">${timeSpent} minutes</h5>
      </div>
      
      <div class="mb-3">
        <h6>What you learned:</h6>
        <ul class="text-start">
          ${this.generateLearningPoints(percentage)}
        </ul>
      </div>
      
      <div class="d-flex gap-2 justify-content-center">
        <button class="btn btn-outline-primary btn-sm" onclick="quizzesPage.startQuiz('${this.currentQuiz.id}')">
          <i class="bi bi-arrow-clockwise me-1"></i>Retake Quiz
        </button>
        <button class="btn btn-outline-success btn-sm" onclick="app.navigate('education')">
          <i class="bi bi-book me-1"></i>Learn More
        </button>
      </div>
    `;

    const resultsModal = new bootstrap.Modal(document.getElementById('quizResultsModal'));
    resultsModal.show();
  }

  generateLearningPoints(percentage) {
    const points = [];
    
    if (percentage < 70) {
      points.push('Review the educational content to improve your understanding');
      points.push('Focus on areas where you missed questions');
    }
    
    points.push('Energy conservation is an ongoing learning process');
    points.push('Small changes in daily habits can make a big difference');
    points.push('Stay updated with the latest energy-saving technologies');
    
    return points.map(point => `<li>${point}</li>`).join('');
  }

  async saveQuizResult(percentage) {
    try {
      const response = await dataManager.submitQuizResult(
        app.currentUser.id,
        this.currentQuiz.id,
        this.userAnswers,
        percentage
      );

      if (response.success) {
        console.log('Quiz result saved successfully');
      }
    } catch (error) {
      console.error('Error saving quiz result:', error);
    }
  }

  shareResults() {
    const percentage = Math.round((this.quizScore / this.currentQuiz.questions.length) * 100);
    
    const shareText = `I just took the "${this.currentQuiz.title}" quiz on EnergyAware and scored ${percentage}%! 
    Test your energy knowledge at EnergyAware.com!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Quiz Results',
        text: shareText
      });
    } else {
      navigator.clipboard.writeText(shareText).then(() => {
        app.showAlert('Results copied to clipboard!', 'success');
      });
    }
  }

  getMockQuizzes() {
    return [
      {
        id: 1,
        title: 'Energy Basics Quiz',
        description: 'Test your fundamental knowledge of energy and its impact on the environment.',
        questions: 10,
        category: 'general',
        difficulty: 'easy',
        questions: this.getGeneralQuizQuestions()
      },
      {
        id: 2,
        title: 'Home Energy Efficiency',
        description: 'How much do you know about saving energy at home?',
        questions: 8,
        category: 'home',
        difficulty: 'medium',
        questions: this.getHomeEnergyQuizQuestions()
      },
      {
        id: 3,
        title: 'Sustainable Transportation',
        description: 'Test your knowledge of eco-friendly transportation options.',
        questions: 6,
        category: 'transportation',
        difficulty: 'medium',
        questions: this.getTransportationQuizQuestions()
      },
      {
        id: 4,
        title: 'Renewable Energy Sources',
        description: 'Learn about different types of clean energy and how they work.',
        questions: 7,
        category: 'renewables',
        difficulty: 'hard',
        questions: this.getRenewablesQuizQuestions()
      }
    ];
  }

  getGeneralQuizQuestions() {
    return [
      {
        question: 'What is the primary greenhouse gas that contributes to climate change?',
        options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
        correctAnswer: 1,
        explanation: 'Carbon dioxide (CO2) is the primary greenhouse gas emitted through human activities, particularly from burning fossil fuels.'
      },
      {
        question: 'Which of the following is the most energy-efficient light bulb?',
        options: ['Incandescent', 'CFL', 'LED', 'Halogen'],
        correctAnswer: 2,
        explanation: 'LED bulbs use 75% less energy than incandescent bulbs and last 25 times longer.'
      },
      {
        question: 'What percentage of global energy consumption comes from renewable sources?',
        options: ['10%', '20%', '30%', '40%'],
        correctAnswer: 1,
        explanation: 'As of 2023, renewable energy accounts for approximately 20% of global energy consumption, with solar and wind leading the growth.'
      },
      {
        question: 'Which activity has the highest carbon footprint per hour?',
        options: ['Driving a car', 'Using a laptop', 'Watching TV', 'Taking a shower'],
        correctAnswer: 0,
        explanation: 'Driving a car produces significantly more CO2 emissions per hour compared to household activities.'
      },
      {
        question: 'What is the average home energy use breakdown for heating/cooling?',
        options: ['25%', '45%', '65%', '85%'],
        correctAnswer: 1,
        explanation: 'Heating and cooling typically account for about 45% of total home energy consumption.'
      }
    ];
  }

  getHomeEnergyQuizQuestions() {
    return [
      {
        question: 'What is the most effective way to reduce heating costs?',
        options: ['Close all windows', 'Lower thermostat by 2°F', 'Use space heaters', 'Open curtains during day'],
        correctAnswer: 1,
        explanation: 'Lowering your thermostat by just 2°F can save 3-5% on heating costs while maintaining comfort.'
      },
      {
        question: 'Which appliance typically uses the most energy in a home?',
        options: ['Refrigerator', 'Air conditioner', 'Water heater', 'Washing machine'],
        correctAnswer: 2,
        explanation: 'Water heaters typically account for about 18% of total home energy use, making them one of the highest energy consumers.'
      },
      {
        question: 'What is phantom load?',
        options: ['Heavy electrical equipment', 'Energy used by devices when turned off', 'Solar panel efficiency', 'Wind turbine output'],
        correctAnswer: 1,
        explanation: 'Phantom load refers to electricity consumed by electronic devices when they are turned off but still plugged in.'
      }
    ];
  }

  getTransportationQuizQuestions() {
    return [
      {
        question: 'Which mode of transportation has the lowest carbon footprint per passenger mile?',
        options: ['Driving alone', 'Carpooling', 'Public bus', 'Walking/biking'],
        correctAnswer: 3,
        explanation: 'Walking and biking produce zero direct emissions, making them the most environmentally friendly transportation options.'
      },
      {
        question: 'How much can you reduce your carbon footprint by carpooling?',
        options: ['10%', '25%', '50%', '75%'],
        correctAnswer: 2,
        explanation: 'Carpooling can reduce your transportation carbon footprint by approximately 50% compared to driving alone.'
      }
    ];
  }

  getRenewablesQuizQuestions() {
    return [
      {
        question: 'Which renewable energy source has the highest capacity factor?',
        options: ['Solar', 'Wind', 'Hydroelectric', 'Geothermal'],
        correctAnswer: 2,
        explanation: 'Hydroelectric power typically has the highest capacity factor among renewable sources, often exceeding 90%.'
      },
      {
        question: 'What is the main advantage of distributed solar energy?',
        options: ['Higher efficiency', 'Reduced transmission losses', 'Lower cost', 'Better storage'],
        correctAnswer: 1,
        explanation: 'Distributed solar reduces transmission losses by generating power close to where it\'s consumed.'
      }
    ];
  }
}

// Update the main app's quizzes page render method
if (window.app) {
  window.app.renderQuizzesPage = function() {
    window.quizzesPage = new QuizzesPage();
    return ''; // Content is rendered directly to #app
  };
}
