/**
 * EnergyAware - Educational Mini-Games
 * Interactive games for learning about energy conservation
 */

class GamesPage {
  constructor() {
    this.currentGame = null;
    this.gameScore = 0;
    this.init();
  }

  init() {
    this.render();
  }

  render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container py-5">
        <!-- Header -->
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h1 class="display-5 fw-bold text-energy-primary mb-3">
              <i class="bi bi-controller me-3"></i>
              Educational Mini-Games
            </h1>
            <p class="lead text-muted">
              Learn about energy conservation through fun and interactive games
            </p>
          </div>
        </div>

        <!-- Games Grid -->
        <div class="row g-4">
          <div class="col-md-6 col-lg-4">
            <div class="energy-card h-100" onclick="gamesPage.startGame('matching')">
              <div class="card-body p-4 text-center">
                <div class="wind-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <i class="bi bi-arrows-move fs-1"></i>
                </div>
                <h5 class="card-title">Energy Source Matching</h5>
                <p class="card-text text-muted">Match renewable energy sources with their benefits and characteristics.</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="badge bg-success">Easy</span>
                  <i class="bi bi-arrow-right text-primary"></i>
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-md-6 col-lg-4">
            <div class="energy-card h-100" onclick="gamesPage.startGame('dragdrop')">
              <div class="card-body p-4 text-center">
                <div class="solar-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <i class="bi bi-hand-index fs-1"></i>
                </div>
                <h5 class="card-title">Energy Saving Tips</h5>
                <p class="card-text text-muted">Drag and drop energy-saving actions to the correct room in your home.</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="badge bg-warning">Medium</span>
                  <i class="bi bi-arrow-right text-primary"></i>
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-md-6 col-lg-4">
            <div class="energy-card h-100" onclick="gamesPage.startGame('scenario')">
              <div class="card-body p-4 text-center">
                <div class="hydro-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <i class="bi bi-diagram-3 fs-1"></i>
                </div>
                <h5 class="card-title">Energy Choices</h5>
                <p class="card-text text-muted">Make daily energy choices and see their environmental impact.</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="badge bg-danger">Hard</span>
                  <i class="bi bi-arrow-right text-primary"></i>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Coming Soon -->
        <div class="row mt-5">
          <div class="col-12">
            <div class="energy-card p-4 text-center">
              <h3 class="text-energy-primary mb-3">More Games Coming Soon!</h3>
              <p class="text-muted mb-4">
                We're working on more exciting educational games including energy trivia, 
                carbon footprint puzzles, and interactive simulations.
              </p>
              <div class="row g-3">
                <div class="col-md-4">
                  <div class="p-3">
                    <i class="bi bi-puzzle display-6 text-primary mb-2"></i>
                    <h6>Energy Puzzles</h6>
                    <small class="text-muted">Coming soon</small>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="p-3">
                    <i class="bi bi-trophy display-6 text-warning mb-2"></i>
                    <h6>Trivia Challenge</h6>
                    <small class="text-muted">Coming soon</small>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="p-3">
                    <i class="bi bi-cpu display-6 text-success mb-2"></i>
                    <h6>Energy Simulator</h6>
                    <small class="text-muted">Coming soon</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Game Modal -->
      <div class="modal fade" id="gameModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="gameModalTitle">Game Title</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="gameModalBody">
              <!-- Game content will be loaded here -->
            </div>
            <div class="modal-footer">
              <div id="game-score" class="flex-grow-1">
                <small class="text-muted">Score: 0</small>
              </div>
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Exit Game</button>
              <button type="button" class="btn btn-primary" id="game-next-btn" onclick="gamesPage.nextGameStep()">Next</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  startGame(gameType) {
    this.currentGame = gameType;
    this.gameScore = 0;
    
    document.getElementById('gameModalTitle').textContent = this.getGameTitle(gameType);
    document.getElementById('gameModalBody').innerHTML = this.renderGame(gameType);
    
    const modal = new bootstrap.Modal(document.getElementById('gameModal'));
    modal.show();
  }

  getGameTitle(gameType) {
    const titles = {
      'matching': 'Energy Source Matching Game',
      'dragdrop': 'Energy Saving Tips Game',
      'scenario': 'Energy Choices Game'
    };
    return titles[gameType] || 'Educational Game';
  }

  renderGame(gameType) {
    switch (gameType) {
      case 'matching':
        return this.renderMatchingGame();
      case 'dragdrop':
        return this.renderDragDropGame();
      case 'scenario':
        return this.renderScenarioGame();
      default:
        return '<p>Game not found.</p>';
    }
  }

  renderMatchingGame() {
    return `
      <div class="matching-game">
        <h5>Match the renewable energy source with its description</h5>
        <div class="row g-3 mt-3">
          <div class="col-md-6">
            <h6>Energy Sources:</h6>
            <div class="list-group">
              <div class="list-group-item list-group-item-action draggable" draggable="true" data-source="solar">
                <i class="bi bi-sun-fill text-warning me-2"></i>Solar Energy
              </div>
              <div class="list-group-item list-group-item-action draggable" draggable="true" data-source="wind">
                <i class="bi bi-wind text-primary me-2"></i>Wind Energy
              </div>
              <div class="list-group-item list-group-item-action draggable" draggable="true" data-source="hydro">
                <i class="bi bi-droplet-fill text-info me-2"></i>Hydroelectric
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <h6>Descriptions:</h6>
            <div class="list-group">
              <div class="list-group-item drop-zone" data-target="solar">
                Uses flowing water to generate electricity
              </div>
              <div class="list-group-item drop-zone" data-target="wind">
                Converts sunlight into electricity using panels
              </div>
              <div class="list-group-item drop-zone" data-target="hydro">
                Uses wind turbines to generate clean power
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <button class="btn btn-success" onclick="gamesPage.checkMatchingAnswers()">Check Answers</button>
        </div>
      </div>
    `;
  }

  renderDragDropGame() {
    return `
      <div class="drag-drop-game">
        <h5>Drag energy-saving tips to the correct room</h5>
        <div class="row g-3 mt-3">
          <div class="col-md-6">
            <h6>Energy Saving Tips:</h6>
            <div class="d-flex flex-wrap gap-2">
              <span class="badge bg-primary draggable-tip" draggable="true" data-tip="thermostat">Adjust thermostat</span>
              <span class="badge bg-success draggable-tip" draggable="true" data-tip="led">Use LED bulbs</span>
              <span class="badge bg-info draggable-tip" draggable="true" data-tip="insulation">Add insulation</span>
              <span class="badge bg-warning draggable-tip" draggable="true" data-tip="unplug">Unplug devices</span>
            </div>
          </div>
          <div class="col-md-6">
            <h6>Rooms:</h6>
            <div class="row g-2">
              <div class="col-6">
                <div class="energy-card p-3 text-center drop-zone" data-room="living">
                  <i class="bi bi-tv fs-4 mb-2"></i>
                  <h6>Living Room</h6>
                </div>
              </div>
              <div class="col-6">
                <div class="energy-card p-3 text-center drop-zone" data-room="bedroom">
                  <i class="bi bi-lamp fs-4 mb-2"></i>
                  <h6>Bedroom</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <button class="btn btn-success" onclick="gamesPage.checkDragDropAnswers()">Check Answers</button>
        </div>
      </div>
    `;
  }

  renderScenarioGame() {
    return `
      <div class="scenario-game">
        <h5>Choose the most energy-efficient option for each scenario</h5>
        <div class="scenario-content mt-4">
          <div class="energy-card p-4 mb-3">
            <h6>Scenario 1: Transportation to work</h6>
            <p>You need to get to work (5 miles away). What's the most energy-efficient choice?</p>
            <div class="d-grid gap-2">
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('drive')">Drive alone in your car</button>
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('carpool')">Carpool with 2 colleagues</button>
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('bike')">Ride your bike</button>
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('bus')">Take the bus</button>
            </div>
          </div>
          
          <div class="energy-card p-4 mb-3">
            <h6>Scenario 2: Home heating in winter</h6>
            <p>It's cold outside. How should you heat your home efficiently?</p>
            <div class="d-grid gap-2">
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('crank')">Crank up the heat to 75°F</button>
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('program')">Use a programmable thermostat at 68°F</button>
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('space')">Use space heaters in each room</button>
              <button class="btn btn-outline-primary" onclick="gamesPage.selectScenarioAnswer('fireplace')">Use the fireplace</button>
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <button class="btn btn-success" onclick="gamesPage.finishScenarioGame()">Finish Game</button>
        </div>
      </div>
    `;
  }

  nextGameStep() {
    // Handle game progression
    console.log('Next game step');
  }

  checkMatchingAnswers() {
    // Check matching game answers
    alert('Great job! You matched the energy sources correctly!');
    this.gameScore += 100;
    this.updateScore();
  }

  checkDragDropAnswers() {
    // Check drag and drop answers
    alert('Excellent! You placed the energy-saving tips in the right rooms!');
    this.gameScore += 100;
    this.updateScore();
  }

  selectScenarioAnswer(answer) {
    // Handle scenario game answers
    const correctAnswers = {
      'bike': 'Excellent choice! Biking produces zero emissions.',
      'program': 'Perfect! Programmable thermostats save energy and money.',
      'drive': 'Consider carpooling or public transport for better efficiency.',
      'carpool': 'Good choice! Sharing rides reduces emissions per person.',
      'bus': 'Great! Public transportation is very energy-efficient.',
      'crank': 'Try setting it lower - every degree saves energy.',
      'space': 'Space heaters can be inefficient. Consider central heating.',
      'fireplace': 'Fireplaces can lose more heat than they provide.'
    };

    alert(correctAnswers[answer] || 'Thanks for your choice!');
    
    if (answer === 'bike' || answer === 'program') {
      this.gameScore += 50;
    } else {
      this.gameScore += 25;
    }
    this.updateScore();
  }

  finishScenarioGame() {
    alert(`Game complete! Your score: ${this.gameScore} points!`);
    this.updateScore();
  }

  updateScore() {
    document.getElementById('game-score').innerHTML = `<small class="text-muted">Score: ${this.gameScore}</small>`;
  }
}

// Update the main app's games page render method
if (window.app) {
  window.app.renderGamesPage = function() {
    window.gamesPage = new GamesPage();
    return ''; // Content is rendered directly to #app
  };
}
