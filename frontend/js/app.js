/**
 * EnergyAware - Main Application
 * Single-page application with routing and user management
 */

class EnergyAwareApp {
  constructor() {
    this.currentUser = null;
    this.currentPage = 'home';
    this.isAuthenticated = false;
    this.isAdmin = false;
    
    // Initialize the application
    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    console.log('EnergyAware App Initializing...');
    
    // Check for existing authentication
    this.checkAuthentication();
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Load the initial page
    this.navigate('home');
    
    console.log('EnergyAware App Ready!');
  }

  /**
   * Check if user is already authenticated
   */
  checkAuthentication() {
    const userData = localStorage.getItem('energyaware_user');
    if (userData) {
      try {
        this.currentUser = JSON.parse(userData);
        this.isAuthenticated = true;
        this.isAdmin = this.currentUser.role === 'admin';
        this.updateAuthUI();
        console.log('User authenticated:', this.currentUser.name);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('energyaware_user');
      }
    }
  }

  /**
   * Set up global event listeners
   */
  setupEventListeners() {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLogin();
    });

    // Register form
    document.getElementById('registerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleRegister();
    });

    // Fallback calculator form (added dynamically)
    document.addEventListener('submit', (e) => {
      if (e.target.id === 'fallback-calculator-form') {
        e.preventDefault();
        this.handleFallbackCalculator();
      }
    });

    // Global error handling
    window.addEventListener('error', (e) => {
      console.error('Global error:', e.error);
      this.showAlert('An unexpected error occurred. Please try again.', 'danger');
    });
  }

  /**
   * Navigation system
   */
  navigate(page) {
    console.log(`Navigating to: ${page}`);
    
    // Update current page
    this.currentPage = page;
    
    // Update navigation active states
    this.updateNavigation();
    
    // Show loading
    this.showLoading();
    
    // Load page content
    setTimeout(() => {
      this.loadPageContent(page);
    }, 100);
  }

  /**
   * Update navigation active states
   */
  updateNavigation() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('onclick')?.includes(`'${this.currentPage}'`)) {
        link.classList.add('active');
      }
    });
  }

  /**
   * Load page content based on current page
   */
  loadPageContent(page) {
    const app = document.getElementById('app');
    
    switch (page) {
      case 'home':
        app.innerHTML = this.renderHomePage();
        break;
      case 'education':
        app.innerHTML = this.renderEducationPage();
        break;
      case 'calculator':
        app.innerHTML = this.renderCalculatorPage();
        break;
      case 'quizzes':
        app.innerHTML = this.renderQuizzesPage();
        break;
      case 'games':
        app.innerHTML = this.renderGamesPage();
        break;
      case 'leaderboard':
        app.innerHTML = this.renderLeaderboardPage();
        break;
      case 'profile':
        if (!this.isAuthenticated) {
          this.showLoginModal();
          this.navigate('home');
          return;
        }
        app.innerHTML = this.renderProfilePage();
        break;
      case 'admin':
        if (!this.isAuthenticated || !this.isAdmin) {
          this.showAlert('Access denied. Admin privileges required.', 'danger');
          this.navigate('home');
          return;
        }
        app.innerHTML = this.renderAdminPage();
        break;
      default:
        app.innerHTML = this.renderHomePage();
    }
    
    // Hide loading
    this.hideLoading();
    
    // Add fade-in animation
    app.classList.add('fade-in');
  }

  /**
   * Show loading spinner
   */
  showLoading() {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
      spinner.style.display = 'block';
    }
  }

  /**
   * Hide loading spinner
   */
  hideLoading() {
    const spinner = document.getElementById('loading-spinner');
    if (spinner) {
      spinner.style.display = 'none';
    }
  }

  /**
   * Authentication methods
   */
  async handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    try {
      // Simulate API call (replace with real API)
      const response = await this.mockLoginAPI(email, password);
      
      if (response.success) {
        this.currentUser = response.user;
        this.isAuthenticated = true;
        this.isAdmin = response.user.role === 'admin';
        
        // Store user data
        localStorage.setItem('energyaware_user', JSON.stringify(this.currentUser));
        
        // Update UI
        this.updateAuthUI();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
        
        // Clear form
        document.getElementById('loginForm').reset();
        
        this.showAlert(`Welcome back, ${this.currentUser.name}!`, 'success');
        
        // Reload current page to show authenticated content
        this.loadPageContent(this.currentPage);
      } else {
        this.showAlert(response.message, 'danger');
      }
    } catch (error) {
      console.error('Login error:', error);
      this.showAlert('Login failed. Please try again.', 'danger');
    }
  }

  async handleRegister() {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const age = document.getElementById('registerAge').value;
    const state = document.getElementById('registerState').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerPasswordConfirm').value;

    // Validation
    if (password !== confirmPassword) {
      this.showAlert('Passwords do not match.', 'danger');
      return;
    }

    if (password.length < 6) {
      this.showAlert('Password must be at least 6 characters long.', 'danger');
      return;
    }

    try {
      // Simulate API call (replace with real API)
      const response = await this.mockRegisterAPI({
        name, email, age, state, password
      });
      
      if (response.success) {
        this.currentUser = response.user;
        this.isAuthenticated = true;
        this.isAdmin = false;
        
        // Store user data
        localStorage.setItem('energyaware_user', JSON.stringify(this.currentUser));
        
        // Update UI
        this.updateAuthUI();
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
        modal.hide();
        
        // Clear form
        document.getElementById('registerForm').reset();
        
        this.showAlert(`Welcome to EnergyAware, ${this.currentUser.name}!`, 'success');
        
        // Navigate to profile to complete setup
        this.navigate('profile');
      } else {
        this.showAlert(response.message, 'danger');
      }
    } catch (error) {
      console.error('Registration error:', error);
      this.showAlert('Registration failed. Please try again.', 'danger');
    }
  }

  logout() {
    this.currentUser = null;
    this.isAuthenticated = false;
    this.isAdmin = false;
    
    localStorage.removeItem('energyaware_user');
    this.updateAuthUI();
    
    this.showAlert('You have been logged out.', 'info');
    this.navigate('home');
  }

  /**
   * Update authentication UI
   */
  updateAuthUI() {
    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    const adminLink = document.getElementById('admin-link');
    const userName = document.getElementById('user-name');

    if (this.isAuthenticated) {
      authButtons.style.display = 'none';
      userMenu.style.display = 'block';
      userName.textContent = this.currentUser.name;
      
      if (this.isAdmin) {
        adminLink.style.display = 'block';
      } else {
        adminLink.style.display = 'none';
      }
    } else {
      authButtons.style.display = 'flex';
      userMenu.style.display = 'none';
    }
  }

  /**
   * Show modals
   */
  showLoginModal() {
    const modal = new bootstrap.Modal(document.getElementById('loginModal'));
    modal.show();
  }

  showRegisterModal() {
    const modal = new bootstrap.Modal(document.getElementById('registerModal'));
    modal.show();
  }

  /**
   * Show alert messages
   */
  showAlert(message, type = 'info') {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-energy alert-energy-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    // Add to page
    document.body.appendChild(alertDiv);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (alertDiv.parentNode) {
        alertDiv.remove();
      }
    }, 5000);
  }

  handleFallbackCalculator() {
    console.log('Fallback calculator form submitted');
    
    const form = document.getElementById('fallback-calculator-form');
    const formData = new FormData(form);
    
    // Convert form data to object
    const data = {};
    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    console.log('Fallback form data:', data);

    // Check if required fields are filled
    const requiredFields = ['transportation_type', 'home_size', 'diet_type'];
    const missingFields = requiredFields.filter(field => !data[field]);
    
    if (missingFields.length > 0) {
      alert('Please fill in all required fields: ' + missingFields.join(', '));
      return;
    }

    // Simple calculation
    let totalCO2 = 0;
    
    // Transportation
    const transportFactors = {
      'car_heavy': 8000,
      'car_moderate': 5000,
      'car_light': 2000,
      'public': 1000,
      'walk_bike': 0
    };
    totalCO2 += transportFactors[data.transportation_type] || 0;
    
    // Home
    const homeFactors = {
      'small': 2000,
      'medium': 4000,
      'large': 6000
    };
    totalCO2 += homeFactors[data.home_size] || 0;
    
    // Diet
    const dietFactors = {
      'vegan': 1500,
      'vegetarian': 2500,
      'low_meat': 3300,
      'moderate_meat': 4500,
      'high_meat': 7200
    };
    totalCO2 += dietFactors[data.diet_type] || 0;
    
    // Calculate score (lower CO2 = higher score)
    let score = 100 - Math.min(totalCO2 / 200, 100);
    if (score < 0) score = 0;
    
    const result = {
      totalCO2: Math.round(totalCO2),
      score: Math.round(score),
      breakdown: {
        transportation: Math.round(transportFactors[data.transportation_type] || 0),
        home: Math.round(homeFactors[data.home_size] || 0),
        diet: Math.round(dietFactors[data.diet_type] || 0)
      }
    };
    
    console.log('Fallback calculation result:', result);
    this.displayFallbackResults(result);
  }

  displayFallbackResults(result) {
    const resultsDiv = document.getElementById('fallback-results');
    const contentDiv = document.getElementById('fallback-results-content');
    
    const scoreClass = result.score >= 80 ? 'text-success' : result.score >= 60 ? 'text-warning' : 'text-danger';
    
    contentDiv.innerHTML = `
      <div class="row">
        <div class="col-md-6">
          <div class="text-center p-3 bg-light rounded mb-3">
            <h2 class="${scoreClass} mb-1">${result.score}/100</h2>
            <p class="text-muted">Your Score</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="text-center p-3 bg-light rounded mb-3">
            <h2 class="text-info mb-1">${result.totalCO2} kg</h2>
            <p class="text-muted">CO2 per year</p>
          </div>
        </div>
      </div>
      
      <h5>Breakdown:</h5>
      <div class="row g-3 mb-4">
        <div class="col-4">
          <div class="text-center p-2 border rounded">
            <h6 class="text-primary">Transportation</h6>
            <p class="mb-0">${result.breakdown.transportation} kg</p>
          </div>
        </div>
        <div class="col-4">
          <div class="text-center p-2 border rounded">
            <h6 class="text-success">Home</h6>
            <p class="mb-0">${result.breakdown.home} kg</p>
          </div>
        </div>
        <div class="col-4">
          <div class="text-center p-2 border rounded">
            <h6 class="text-warning">Diet</h6>
            <p class="mb-0">${result.breakdown.diet} kg</p>
          </div>
        </div>
      </div>
      
      <h5>Recommendations:</h5>
      <ul>
        <li>Consider using public transportation or carpooling</li>
        <li>Switch to energy-efficient appliances and LED bulbs</li>
        <li>Reduce meat consumption and eat more plant-based foods</li>
        <li>Unplug electronics when not in use</li>
      </ul>
    `;
    
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
  }

  /**
   * Mock API methods (replace with real API calls)
   */
  async mockLoginAPI(email, password) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock users
    const mockUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        age: '26-35',
        state: 'California',
        role: 'user',
        carbonScore: 8500,
        joinedDate: '2024-01-15'
      },
      {
        id: 2,
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        age: '36-50',
        state: 'Texas',
        role: 'admin',
        carbonScore: 7200,
        joinedDate: '2024-01-01'
      }
    ];

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      return {
        success: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          age: user.age,
          state: user.state,
          role: user.role,
          carbonScore: user.carbonScore,
          joinedDate: user.joinedDate
        }
      };
    } else {
      return {
        success: false,
        message: 'Invalid email or password.'
      };
    }
  }

  async mockRegisterAPI(userData) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if email already exists
    const existingUsers = JSON.parse(localStorage.getItem('energyaware_users') || '[]');
    const emailExists = existingUsers.some(u => u.email === userData.email);
    
    if (emailExists) {
      return {
        success: false,
        message: 'Email already registered.'
      };
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      age: userData.age,
      state: userData.state,
      role: 'user',
      carbonScore: 0,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    // Store user
    existingUsers.push(newUser);
    localStorage.setItem('energyaware_users', JSON.stringify(existingUsers));

    return {
      success: true,
      user: newUser
    };
  }

  /**
   * Page render methods (to be implemented by individual page modules)
   */
  renderHomePage() {
    return `
      <div class="container py-5">
        <div class="row">
          <div class="col-12 text-center mb-5">
            <h1 class="display-4 fw-bold text-energy-primary mb-3">
              <i class="bi bi-lightning-charge-fill me-3"></i>
              Welcome to EnergyAware
            </h1>
            <p class="lead text-muted">
              Discover your personal energy impact and learn how to make a difference for our planet.
            </p>
          </div>
        </div>
        
        <div class="row g-4">
          <div class="col-md-4">
            <div class="energy-card h-100 p-4 text-center">
              <div class="solar-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-book fs-1"></i>
              </div>
              <h4>Learn</h4>
              <p class="text-muted">Discover how your daily choices impact energy consumption and climate change.</p>
              <button class="btn btn-primary interactive-btn" onclick="app.navigate('education')">
                Start Learning
              </button>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="energy-card h-100 p-4 text-center">
              <div class="wind-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-calculator fs-1"></i>
              </div>
              <h4>Calculate</h4>
              <p class="text-muted">Find out your personal carbon footprint and get personalized recommendations.</p>
              <button class="btn btn-primary interactive-btn" onclick="app.navigate('calculator')">
                Calculate Now
              </button>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="energy-card h-100 p-4 text-center">
              <div class="hydro-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                <i class="bi bi-controller fs-1"></i>
              </div>
              <h4>Play & Learn</h4>
              <p class="text-muted">Test your knowledge with interactive quizzes and fun educational games.</p>
              <button class="btn btn-primary interactive-btn" onclick="app.navigate('quizzes')">
                Start Playing
              </button>
            </div>
          </div>
        </div>
        
        <div class="row mt-5">
          <div class="col-12">
            <div class="energy-card p-4 text-center">
              <h3 class="text-energy-primary mb-3">Ready to Make a Difference?</h3>
              <p class="text-muted mb-4">
                Join thousands of people who are already reducing their energy impact and contributing to a sustainable future.
              </p>
              <div class="d-flex justify-content-center gap-3">
                <button class="btn btn-primary btn-lg interactive-btn" onclick="app.showRegisterModal()">
                  <i class="bi bi-person-plus me-2"></i>Join EnergyAware
                </button>
                <button class="btn btn-outline-primary btn-lg interactive-btn" onclick="app.navigate('leaderboard')">
                  <i class="bi bi-trophy me-2"></i>View Leaderboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderEducationPage() {
    // Initialize education page
    window.educationPage = new EducationPage();
    return ''; // Content is rendered directly to #app by EducationPage
  }

  renderCalculatorPage() {
    console.log('renderCalculatorPage called');
    console.log('CalculatorPage available:', typeof CalculatorPage);
    
    try {
      // Initialize calculator page
      window.calculatorPage = new CalculatorPage();
      console.log('CalculatorPage instantiated successfully');
      return ''; // Content is rendered directly to #app by CalculatorPage
    } catch (error) {
      console.error('Error creating CalculatorPage:', error);
      
      // Fallback: render simple calculator directly
      return `
        <div class="container py-5">
          <div class="row mb-5">
            <div class="col-12 text-center">
              <h1 class="display-5 fw-bold text-primary mb-3">
                <i class="bi bi-calculator-fill me-3"></i>
                Carbon Footprint Calculator
              </h1>
              <p class="lead text-muted">
                Discover your personal energy impact and get personalized recommendations
              </p>
            </div>
          </div>

          <div class="row">
            <div class="col-lg-8 mx-auto">
              <div class="energy-card p-4">
                <h3 class="text-center mb-4">Simple Calculator</h3>
                <form id="fallback-calculator-form">
                  <div class="mb-3">
                    <label class="form-label">Transportation Type</label>
                    <select class="form-select" name="transportation_type" required>
                      <option value="">Select your primary transportation</option>
                      <option value="car_heavy">Drive everywhere (20+ miles/day)</option>
                      <option value="car_moderate">Drive regularly (10-20 miles/day)</option>
                      <option value="car_light">Drive occasionally (<10 miles/day)</option>
                      <option value="public">Use public transportation</option>
                      <option value="walk_bike">Walk, bike, or work from home</option>
                    </select>
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Home Size</label>
                    <select class="form-select" name="home_size" required>
                      <option value="">Select home size</option>
                      <option value="small">Small (1-2 bedrooms)</option>
                      <option value="medium">Medium (3-4 bedrooms)</option>
                      <option value="large">Large (5+ bedrooms)</option>
                    </select>
                  </div>

                  <div class="mb-3">
                    <label class="form-label">Diet Type</label>
                    <select class="form-select" name="diet_type" required>
                      <option value="">Select your diet</option>
                      <option value="vegan">Vegan (no animal products)</option>
                      <option value="vegetarian">Vegetarian (no meat)</option>
                      <option value="low_meat">Low meat (meat 1-2 times/week)</option>
                      <option value="moderate_meat">Moderate meat (meat 3-4 times/week)</option>
                      <option value="high_meat">High meat (meat daily)</option>
                    </select>
                  </div>

                  <div class="text-center">
                    <button type="submit" class="btn btn-primary btn-lg">
                      <i class="bi bi-calculator me-2"></i>Calculate My Footprint
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div id="fallback-results" class="row mt-4" style="display: none;">
            <div class="col-lg-8 mx-auto">
              <div class="energy-card p-4">
                <h4>Your Carbon Footprint Results</h4>
                <div id="fallback-results-content"></div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  renderQuizzesPage() {
    // Initialize quizzes page
    window.quizzesPage = new QuizzesPage();
    return ''; // Content is rendered directly to #app by QuizzesPage
  }

  renderGamesPage() {
    // Initialize games page
    window.gamesPage = new GamesPage();
    return ''; // Content is rendered directly to #app by GamesPage
  }

  renderLeaderboardPage() {
    // Initialize leaderboard page
    window.leaderboardPage = new LeaderboardPage();
    return ''; // Content is rendered directly to #app by LeaderboardPage
  }

  renderProfilePage() {
    return '<div class="container py-5"><h2>Your Profile</h2><p>Profile page will be loaded here...</p></div>';
  }

  renderAdminPage() {
    // Initialize admin page
    window.adminPage = new AdminPage();
    return ''; // Content is rendered directly to #app by AdminPage
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new EnergyAwareApp();
});
