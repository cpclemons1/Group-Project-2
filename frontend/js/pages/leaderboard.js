/**
 * EnergyAware - Leaderboard
 * Global rankings with filtering options
 */

class LeaderboardPage {
  constructor() {
    this.leaderboardData = [];
    this.currentFilters = {
      state: '',
      age: '',
      category: 'all'
    };
    this.init();
  }

  async init() {
    await this.loadLeaderboard();
    this.render();
  }

  async loadLeaderboard() {
    try {
      const response = await dataManager.getLeaderboard(this.currentFilters);
      this.leaderboardData = response.leaderboard || [];
    } catch (error) {
      console.error('Error loading leaderboard:', error);
      this.leaderboardData = this.getMockLeaderboard();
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
              <i class="bi bi-trophy-fill me-3"></i>
              Global Leaderboard
            </h1>
            <p class="lead text-muted">
              See how you compare with other energy-conscious users worldwide
            </p>
          </div>
        </div>

        <!-- Filters -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="energy-card p-4">
              <h5 class="mb-3">Filter Leaderboard</h5>
              <div class="row g-3">
                <div class="col-md-4">
                  <label class="form-label">State/Region</label>
                  <select class="form-select" id="state-filter" onchange="leaderboardPage.applyFilter('state', this.value)">
                    <option value="">All States</option>
                    <option value="California">California</option>
                    <option value="New York">New York</option>
                    <option value="Texas">Texas</option>
                    <option value="Florida">Florida</option>
                    <option value="Washington">Washington</option>
                    <option value="Oregon">Oregon</option>
                  </select>
                </div>
                <div class="col-md-4">
                  <label class="form-label">Age Range</label>
                  <select class="form-select" id="age-filter" onchange="leaderboardPage.applyFilter('age', this.value)">
                    <option value="">All Ages</option>
                    <option value="18-25">18-25</option>
                    <option value="26-35">26-35</option>
                    <option value="36-50">36-50</option>
                    <option value="51-65">51-65</option>
                    <option value="65+">65+</option>
                  </select>
                </div>
                <div class="col-md-4">
                  <label class="form-label">Category</label>
                  <select class="form-select" id="category-filter" onchange="leaderboardPage.applyFilter('category', this.value)">
                    <option value="all">Overall Score</option>
                    <option value="carbon">Carbon Footprint</option>
                    <option value="quizzes">Quiz Performance</option>
                    <option value="engagement">Engagement</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Cards -->
        <div class="row g-4 mb-4">
          <div class="col-md-3">
            <div class="energy-card text-center p-3">
              <h4 class="text-primary mb-1">${this.leaderboardData.length}</h4>
              <small class="text-muted">Total Users</small>
            </div>
          </div>
          <div class="col-md-3">
            <div class="energy-card text-center p-3">
              <h4 class="text-success mb-1">${this.getAverageScore()}</h4>
              <small class="text-muted">Average Score</small>
            </div>
          </div>
          <div class="col-md-3">
            <div class="energy-card text-center p-3">
              <h4 class="text-info mb-1">${this.getTotalCarbonReduced()}</h4>
              <small class="text-muted">CO2 Reduced (kg)</small>
            </div>
          </div>
          <div class="col-md-3">
            <div class="energy-card text-center p-3">
              <h4 class="text-warning mb-1">${this.getTopScore()}</h4>
              <small class="text-muted">Highest Score</small>
            </div>
          </div>
        </div>

        <!-- Leaderboard Table -->
        <div class="row">
          <div class="col-12">
            <div class="energy-card">
              <div class="card-header">
                <h5 class="mb-0">${this.getLeaderboardTitle()}</h5>
              </div>
              <div class="card-body p-0">
                <div class="table-responsive">
                  <table class="table table-hover mb-0">
                    <thead class="table-light">
                      <tr>
                        <th>Rank</th>
                        <th>User</th>
                        <th>Score</th>
                        <th>Location</th>
                        <th>Age</th>
                        <th>Carbon Score</th>
                        <th>Badges</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${this.renderLeaderboardRows()}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Your Position (if logged in) -->
        <div class="row mt-4" id="your-position" style="display: none;">
          <div class="col-12">
            <div class="energy-card p-4">
              <h5>Your Position</h5>
              <div id="your-position-content">
                <!-- User's position will be loaded here -->
              </div>
            </div>
          </div>
        </div>

        <!-- Motivation Section -->
        <div class="row mt-5">
          <div class="col-12">
            <div class="energy-card p-4 text-center">
              <h3 class="text-energy-primary mb-3">Keep Improving!</h3>
              <p class="text-muted mb-4">
                Every small change you make contributes to a more sustainable future. 
                Continue learning and implementing energy-saving practices to climb the leaderboard!
              </p>
              <div class="d-flex gap-3 justify-content-center flex-wrap">
                <button class="btn btn-primary" onclick="app.navigate('calculator')">
                  <i class="bi bi-calculator me-2"></i>Calculate Your Score
                </button>
                <button class="btn btn-outline-primary" onclick="app.navigate('education')">
                  <i class="bi bi-book me-2"></i>Learn More
                </button>
                <button class="btn btn-outline-success" onclick="app.navigate('quizzes')">
                  <i class="bi bi-question-circle me-2"></i>Take Quizzes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderLeaderboardRows() {
    if (this.leaderboardData.length === 0) {
      return `
        <tr>
          <td colspan="7" class="text-center py-5">
            <i class="bi bi-search display-4 text-muted mb-3"></i>
            <h5 class="text-muted">No users found</h5>
            <p class="text-muted">Try adjusting your filters or check back later.</p>
          </td>
        </tr>
      `;
    }

    return this.leaderboardData.map((user, index) => `
      <tr>
        <td>
          <div class="d-flex align-items-center">
            ${index < 3 ? this.getRankIcon(index + 1) : `<span class="badge bg-secondary">${index + 1}</span>`}
          </div>
        </td>
        <td>
          <div class="d-flex align-items-center">
            <div class="avatar-circle me-3">${user.name.charAt(0)}</div>
            <div>
              <strong>${user.name}</strong>
              <br><small class="text-muted">${user.joinedDate || 'Recently joined'}</small>
            </div>
          </div>
        </td>
        <td>
          <div class="score-display">
            <span class="score-number ${this.getScoreClass(user.carbonScore)}">${user.carbonScore}</span>
            <div class="progress mt-1" style="height: 4px;">
              <div class="progress-bar ${this.getScoreClass(user.carbonScore)}" 
                   style="width: ${Math.min(user.carbonScore, 100)}%"></div>
            </div>
          </div>
        </td>
        <td>
          <i class="bi bi-geo-alt me-1"></i>
          ${user.state}
        </td>
        <td>${user.age}</td>
        <td>
          <span class="badge ${this.getCarbonBadgeClass(user.carbonScore)}">
            ${this.getCarbonLevel(user.carbonScore)}
          </span>
        </td>
        <td>
          <div class="d-flex gap-1">
            ${this.getUserBadges(user).map(badge => `
              <span class="badge bg-warning" title="${badge}">
                <i class="bi bi-star-fill"></i>
              </span>
            `).join('')}
          </div>
        </td>
      </tr>
    `).join('');
  }

  getRankIcon(rank) {
    const icons = {
      1: '<i class="bi bi-trophy-fill text-warning"></i>',
      2: '<i class="bi bi-award-fill text-secondary"></i>',
      3: '<i class="bi bi-award text-warning"></i>'
    };
    return icons[rank] || '';
  }

  getScoreClass(score) {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  }

  getCarbonBadgeClass(score) {
    if (score >= 80) return 'bg-success';
    if (score >= 60) return 'bg-warning';
    return 'bg-danger';
  }

  getCarbonLevel(score) {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Very Good';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Average';
    return 'Needs Improvement';
  }

  getUserBadges(user) {
    const badges = [];
    if (user.carbonScore >= 90) badges.push('Eco Champion');
    if (user.quizCount >= 5) badges.push('Quiz Master');
    if (user.streakDays >= 30) badges.push('Consistent Saver');
    return badges;
  }

  getLeaderboardTitle() {
    const category = this.currentFilters.category;
    const titles = {
      'all': 'Overall Energy Consciousness Leaderboard',
      'carbon': 'Carbon Footprint Reduction Leaderboard',
      'quizzes': 'Quiz Performance Leaderboard',
      'engagement': 'Engagement Leaderboard'
    };
    return titles[category] || 'Leaderboard';
  }

  getAverageScore() {
    if (this.leaderboardData.length === 0) return '0';
    const total = this.leaderboardData.reduce((sum, user) => sum + user.carbonScore, 0);
    return Math.round(total / this.leaderboardData.length);
  }

  getTotalCarbonReduced() {
    if (this.leaderboardData.length === 0) return '0';
    return this.leaderboardData.reduce((sum, user) => sum + (user.carbonReduced || 0), 0);
  }

  getTopScore() {
    if (this.leaderboardData.length === 0) return '0';
    return Math.max(...this.leaderboardData.map(user => user.carbonScore));
  }

  async applyFilter(filterType, value) {
    this.currentFilters[filterType] = value;
    await this.loadLeaderboard();
    this.render();
  }

  getMockLeaderboard() {
    return [
      {
        id: 1,
        name: 'Eco Warrior',
        state: 'California',
        age: '26-35',
        carbonScore: 95,
        carbonReduced: 2500,
        joinedDate: '2024-01-15',
        quizCount: 8,
        streakDays: 45
      },
      {
        id: 2,
        name: 'Green Living',
        state: 'Oregon',
        age: '18-25',
        carbonScore: 88,
        carbonReduced: 1800,
        joinedDate: '2024-02-01',
        quizCount: 6,
        streakDays: 32
      },
      {
        id: 3,
        name: 'Energy Saver',
        state: 'Washington',
        age: '36-50',
        carbonScore: 82,
        carbonReduced: 2200,
        joinedDate: '2024-01-20',
        quizCount: 7,
        streakDays: 28
      },
      {
        id: 4,
        name: 'Sustainable Sam',
        state: 'California',
        age: '26-35',
        carbonScore: 78,
        carbonReduced: 1500,
        joinedDate: '2024-02-10',
        quizCount: 4,
        streakDays: 15
      },
      {
        id: 5,
        name: 'Climate Champion',
        state: 'New York',
        age: '51-65',
        carbonScore: 75,
        carbonReduced: 1900,
        joinedDate: '2024-01-25',
        quizCount: 5,
        streakDays: 20
      },
      {
        id: 6,
        name: 'Green Thumb',
        state: 'Texas',
        age: '18-25',
        carbonScore: 72,
        carbonReduced: 1200,
        joinedDate: '2024-02-15',
        quizCount: 3,
        streakDays: 12
      },
      {
        id: 7,
        name: 'Eco Explorer',
        state: 'Florida',
        age: '26-35',
        carbonScore: 68,
        carbonReduced: 1100,
        joinedDate: '2024-02-20',
        quizCount: 2,
        streakDays: 8
      },
      {
        id: 8,
        name: 'Energy Enthusiast',
        state: 'Washington',
        age: '36-50',
        carbonScore: 65,
        carbonReduced: 900,
        joinedDate: '2024-02-25',
        quizCount: 3,
        streakDays: 10
      }
    ];
  }
}

// Update the main app's leaderboard page render method
if (window.app) {
  window.app.renderLeaderboardPage = function() {
    window.leaderboardPage = new LeaderboardPage();
    return ''; // Content is rendered directly to #app
  };
}
