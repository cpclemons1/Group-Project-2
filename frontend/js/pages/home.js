/**
 * EnergyAware - Home Page
 * Landing page with overview and quick access to features
 */

class HomePage {
  constructor() {
    this.init();
  }

  init() {
    this.render();
  }

  render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="container py-5">
        <!-- Hero Section -->
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h1 class="display-4 fw-bold text-energy-primary mb-4">
              <i class="bi bi-lightning-charge-fill me-3"></i>
              Welcome to EnergyAware
            </h1>
            <p class="lead text-muted mb-4">
              Discover your personal energy impact and learn how to make a difference for our planet
            </p>
            <div class="d-flex gap-3 justify-content-center flex-wrap">
              <button class="btn btn-primary btn-lg interactive-btn" onclick="app.navigate('calculator')">
                <i class="bi bi-calculator me-2"></i>Calculate Your Impact
              </button>
              <button class="btn btn-outline-primary btn-lg interactive-btn" onclick="app.navigate('education')">
                <i class="bi bi-book me-2"></i>Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Features Grid -->
        <div class="row g-4 mb-5">
          <div class="col-md-6 col-lg-3">
            <div class="energy-card text-center p-4 h-100">
              <div class="solar-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-calculator fs-1"></i>
              </div>
              <h5>Carbon Calculator</h5>
              <p class="text-muted">Discover your personal carbon footprint and get personalized recommendations.</p>
              <button class="btn btn-outline-primary btn-sm" onclick="app.navigate('calculator')">
                Try Calculator
              </button>
            </div>
          </div>
          
          <div class="col-md-6 col-lg-3">
            <div class="energy-card text-center p-4 h-100">
              <div class="wind-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-book fs-1"></i>
              </div>
              <h5>Educational Hub</h5>
              <p class="text-muted">Learn about energy conservation, renewable sources, and sustainable living.</p>
              <button class="btn btn-outline-primary btn-sm" onclick="app.navigate('education')">
                Explore Content
              </button>
            </div>
          </div>
          
          <div class="col-md-6 col-lg-3">
            <div class="energy-card text-center p-4 h-100">
              <div class="hydro-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-question-circle fs-1"></i>
              </div>
              <h5>Quizzes & Lessons</h5>
              <p class="text-muted">Test your knowledge with interactive quizzes and educational lessons.</p>
              <button class="btn btn-outline-primary btn-sm" onclick="app.navigate('quizzes')">
                Take Quiz
              </button>
            </div>
          </div>
          
          <div class="col-md-6 col-lg-3">
            <div class="energy-card text-center p-4 h-100">
              <div class="renewable-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-trophy fs-1"></i>
              </div>
              <h5>Leaderboard</h5>
              <p class="text-muted">See how you compare with other energy-conscious users worldwide.</p>
              <button class="btn btn-outline-primary btn-sm" onclick="app.navigate('leaderboard')">
                View Rankings
              </button>
            </div>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="row g-4 mb-5">
          <div class="col-12">
            <div class="energy-card p-4">
              <h3 class="text-center mb-4">Your Impact Matters</h3>
              <div class="row g-3 text-center">
                <div class="col-md-3">
                  <div class="p-3">
                    <h4 class="text-primary mb-1">16 tons</h4>
                    <small class="text-muted">Average US carbon footprint per year</small>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="p-3">
                    <h4 class="text-success mb-1">3x</h4>
                    <small class="text-muted">Global average carbon footprint</small>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="p-3">
                    <h4 class="text-warning mb-1">20%</h4>
                    <small class="text-muted">Energy from renewable sources globally</small>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="p-3">
                    <h4 class="text-info mb-1">45%</h4>
                    <small class="text-muted">Home energy used for heating/cooling</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="row">
          <div class="col-12 text-center">
            <div class="energy-card p-5">
              <h2 class="text-energy-primary mb-3">Ready to Make a Difference?</h2>
              <p class="lead text-muted mb-4">
                Join thousands of users who are already reducing their carbon footprint and learning about sustainable energy.
              </p>
              <div class="d-flex gap-3 justify-content-center flex-wrap">
                <button class="btn btn-primary btn-lg interactive-btn" onclick="app.navigate('calculator')">
                  <i class="bi bi-calculator me-2"></i>Start Your Journey
                </button>
                <button class="btn btn-outline-primary btn-lg interactive-btn" onclick="app.showRegisterModal()">
                  <i class="bi bi-person-plus me-2"></i>Create Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}

// Update the main app's home page render method
if (window.app) {
  window.app.renderHomePage = function() {
    window.homePage = new HomePage();
    return ''; // Content is rendered directly to #app
  };
}
