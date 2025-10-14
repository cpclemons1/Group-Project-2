/**
 * EnergyAware - Educational Hub Page
 * Interactive learning content about personal energy impact
 */

class EducationPage {
  constructor() {
    this.currentCategory = 'all';
    this.content = [];
    this.init();
  }

  async init() {
    await this.loadContent();
    this.render();
  }

  async loadContent() {
    try {
      const response = await dataManager.getEducationalContent(this.currentCategory);
      this.content = response.content || [];
    } catch (error) {
      console.error('Error loading educational content:', error);
      this.content = this.getMockContent();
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
              <i class="bi bi-book-fill me-3"></i>
              Educational Hub
            </h1>
            <p class="lead text-muted">
              Discover how your daily choices impact energy consumption and learn to make a difference
            </p>
          </div>
        </div>

        <!-- Category Filter -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="d-flex flex-wrap gap-2 justify-content-center">
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'all' ? 'active' : ''}" 
                      onclick="educationPage.filterByCategory('all')">
                <i class="bi bi-grid me-2"></i>All Topics
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'home' ? 'active' : ''}" 
                      onclick="educationPage.filterByCategory('home')">
                <i class="bi bi-house me-2"></i>At Home
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'transportation' ? 'active' : ''}" 
                      onclick="educationPage.filterByCategory('transportation')">
                <i class="bi bi-car-front me-2"></i>Transportation
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'renewables' ? 'active' : ''}" 
                      onclick="educationPage.filterByCategory('renewables')">
                <i class="bi bi-lightning-charge me-2"></i>Renewables
              </button>
              <button class="btn btn-outline-primary interactive-btn ${this.currentCategory === 'policy' ? 'active' : ''}" 
                      onclick="educationPage.filterByCategory('policy')">
                <i class="bi bi-shield-check me-2"></i>Policy & Impact
              </button>
            </div>
          </div>
        </div>

        <!-- Featured Article -->
        <div class="row mb-5">
          <div class="col-12">
            <div class="energy-card featured-article">
              <div class="row g-0">
                <div class="col-md-4">
                  <div class="solar-theme h-100 d-flex align-items-center justify-content-center">
                    <i class="bi bi-lightbulb display-1"></i>
                  </div>
                </div>
                <div class="col-md-8">
                  <div class="card-body p-4">
                    <div class="d-flex align-items-center mb-2">
                      <span class="badge bg-warning text-dark me-2">Featured</span>
                      <small class="text-muted">5 min read</small>
                    </div>
                    <h3 class="card-title">Your Personal Energy Impact: A Complete Guide</h3>
                    <p class="card-text">
                      Every choice you make affects your energy footprint. From the moment you wake up to when you go to sleep, 
                      your daily activities consume energy and contribute to greenhouse gas emissions. Learn how small changes 
                      can make a big difference.
                    </p>
                    <button class="btn btn-primary interactive-btn" onclick="educationPage.openArticle('featured')">
                      <i class="bi bi-arrow-right me-2"></i>Read Full Article
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Content Grid -->
        <div class="row g-4" id="content-grid">
          ${this.renderContentGrid()}
        </div>

        <!-- Quick Tips Section -->
        <div class="row mt-5">
          <div class="col-12">
            <h3 class="text-center mb-4">Quick Energy Saving Tips</h3>
            <div class="row g-3">
              <div class="col-md-3">
                <div class="energy-card text-center p-3">
                  <div class="wind-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                    <i class="bi bi-thermometer-sun fs-4"></i>
                  </div>
                  <h6>Adjust Thermostat</h6>
                  <small class="text-muted">Lower by 2°F in winter, raise by 2°F in summer</small>
                </div>
              </div>
              <div class="col-md-3">
                <div class="energy-card text-center p-3">
                  <div class="hydro-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                    <i class="bi bi-lightbulb fs-4"></i>
                  </div>
                  <h6>LED Bulbs</h6>
                  <small class="text-muted">Use 75% less energy than incandescent</small>
                </div>
              </div>
              <div class="col-md-3">
                <div class="energy-card text-center p-3">
                  <div class="renewable-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                    <i class="bi bi-plug fs-4"></i>
                  </div>
                  <h6>Unplug Devices</h6>
                  <small class="text-muted">Phantom loads waste energy 24/7</small>
                </div>
              </div>
              <div class="col-md-3">
                <div class="energy-card text-center p-3">
                  <div class="solar-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                    <i class="bi bi-bicycle fs-4"></i>
                  </div>
                  <h6>Walk or Bike</h6>
                  <small class="text-muted">Reduce transportation emissions</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Article Modal -->
      <div class="modal fade" id="articleModal" tabindex="-1">
        <div class="modal-dialog modal-lg">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="articleModalTitle">Article Title</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body" id="articleModalBody">
              <!-- Article content will be loaded here -->
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button type="button" class="btn btn-primary" onclick="educationPage.takeQuiz()">
                <i class="bi bi-question-circle me-2"></i>Take Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderContentGrid() {
    if (this.content.length === 0) {
      return `
        <div class="col-12 text-center py-5">
          <i class="bi bi-search display-1 text-muted mb-3"></i>
          <h4 class="text-muted">No content found</h4>
          <p class="text-muted">Try selecting a different category or check back later for new content.</p>
        </div>
      `;
    }

    return this.content.map(item => `
      <div class="col-md-6 col-lg-4">
        <div class="education-card h-100" onclick="educationPage.openArticle('${item.id}')">
          <div class="card-body p-4">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <span class="education-category">${this.getCategoryDisplayName(item.category)}</span>
              <small class="text-muted">${item.readTime || '5 min'}</small>
            </div>
            <h5 class="card-title">${item.title}</h5>
            <p class="card-text text-muted">${item.summary}</p>
            <div class="d-flex justify-content-between align-items-center">
              <span class="badge bg-secondary">${item.type || 'Article'}</span>
              <i class="bi bi-arrow-right text-primary"></i>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  getCategoryDisplayName(category) {
    const names = {
      'home': 'At Home',
      'transportation': 'Transportation',
      'renewables': 'Renewables',
      'policy': 'Policy & Impact',
      'general': 'General'
    };
    return names[category] || category;
  }

  async filterByCategory(category) {
    this.currentCategory = category;
    await this.loadContent();
    this.render();
  }

  openArticle(articleId) {
    const article = articleId === 'featured' ? this.getFeaturedArticle() : this.content.find(item => item.id === articleId);
    
    if (!article) {
      app.showAlert('Article not found', 'danger');
      return;
    }

    document.getElementById('articleModalTitle').textContent = article.title;
    document.getElementById('articleModalBody').innerHTML = this.getArticleContent(article);
    
    const modal = new bootstrap.Modal(document.getElementById('articleModal'));
    modal.show();
  }

  getFeaturedArticle() {
    return {
      id: 'featured',
      title: 'Your Personal Energy Impact: A Complete Guide',
      category: 'general',
      type: 'featured'
    };
  }

  getArticleContent(article) {
    if (article.id === 'featured') {
      return this.getFeaturedArticleContent();
    }

    // Return mock content for other articles
    const contentMap = {
      1: this.getHomeEnergyContent(),
      2: this.getTransportationContent(),
      3: this.getRenewablesContent(),
      4: this.getPolicyContent()
    };

    return contentMap[article.id] || this.getDefaultArticleContent();
  }

  getFeaturedArticleContent() {
    return `
      <div class="article-content">
        <div class="mb-4">
          <img src="https://images.unsplash.com/photo-1548611635-b-3b7d3a2b8c2?w=800&h=400&fit=crop" class="img-fluid rounded mb-3" alt="Energy impact">
          <p class="text-muted"><small>Understanding your personal energy footprint is the first step toward making meaningful changes.</small></p>
        </div>

        <h4>What is a Personal Energy Footprint?</h4>
        <p>
          Your personal energy footprint is the total amount of energy you consume directly and indirectly through your daily activities. 
          This includes electricity for your home, fuel for transportation, and the energy embedded in the products and services you use.
        </p>

        <div class="alert alert-info">
          <h6><i class="bi bi-info-circle me-2"></i>Did You Know?</h6>
          <p class="mb-0">The average American's energy footprint is equivalent to about 16 tons of CO2 per year, which is more than 3 times the global average.</p>
        </div>

        <h4>Major Components of Your Energy Footprint</h4>
        
        <h5>1. Home Energy (40% of total footprint)</h5>
        <ul>
          <li><strong>Heating and Cooling:</strong> 45% of home energy use</li>
          <li><strong>Water Heating:</strong> 18% of home energy use</li>
          <li><strong>Lighting:</strong> 9% of home energy use</li>
          <li><strong>Appliances:</strong> 28% of home energy use</li>
        </ul>

        <h5>2. Transportation (28% of total footprint)</h5>
        <ul>
          <li><strong>Personal Vehicles:</strong> The largest contributor</li>
          <li><strong>Public Transportation:</strong> Much more efficient per person</li>
          <li><strong>Air Travel:</strong> High impact for long distances</li>
        </ul>

        <h5>3. Food and Goods (32% of total footprint)</h5>
        <ul>
          <li><strong>Food Production:</strong> Especially meat and dairy</li>
          <li><strong>Consumer Goods:</strong> Manufacturing and shipping</li>
          <li><strong>Services:</strong> Healthcare, education, entertainment</li>
        </ul>

        <h4>Simple Changes, Big Impact</h4>
        <p>You don't need to make drastic changes to reduce your energy footprint. Here are some easy wins:</p>

        <div class="row g-3 mb-4">
          <div class="col-md-6">
            <div class="energy-card p-3">
              <h6><i class="bi bi-thermometer-sun text-warning me-2"></i>Adjust Your Thermostat</h6>
              <p class="mb-0">Save 3-5% on heating/cooling costs for each degree you adjust.</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="energy-card p-3">
              <h6><i class="bi bi-lightbulb text-success me-2"></i>Switch to LED Bulbs</h6>
              <p class="mb-0">Use 75% less energy and last 25 times longer than incandescent bulbs.</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="energy-card p-3">
              <h6><i class="bi bi-car-front text-info me-2"></i>Drive Less, Walk More</h6>
              <p class="mb-0">Even one less car trip per week can reduce your transportation footprint by 15%.</p>
            </div>
          </div>
          <div class="col-md-6">
            <div class="energy-card p-3">
              <h6><i class="bi bi-recycle text-success me-2"></i>Reduce, Reuse, Recycle</h6>
              <p class="mb-0">Every item you don't buy saves the energy used to produce it.</p>
            </div>
          </div>
        </div>

        <h4>Measuring Your Progress</h4>
        <p>
          The key to making lasting changes is to measure your progress. Use our carbon footprint calculator to:
        </p>
        <ul>
          <li>Establish your baseline energy footprint</li>
          <li>Identify your biggest impact areas</li>
          <li>Track improvements over time</li>
          <li>Get personalized recommendations</li>
        </ul>

        <div class="text-center mt-4">
          <button class="btn btn-primary btn-lg" onclick="app.navigate('calculator')">
            <i class="bi bi-calculator me-2"></i>Calculate Your Footprint
          </button>
        </div>
      </div>
    `;
  }

  getHomeEnergyContent() {
    return `
      <h4>Energy Efficiency at Home</h4>
      <p>Your home is where you can make the biggest impact on your energy footprint...</p>
      <!-- More home energy content -->
    `;
  }

  getTransportationContent() {
    return `
      <h4>Sustainable Transportation Options</h4>
      <p>Transportation accounts for a significant portion of personal energy use...</p>
      <!-- More transportation content -->
    `;
  }

  getRenewablesContent() {
    return `
      <h4>Understanding Renewable Energy</h4>
      <p>Renewable energy sources are becoming more accessible and affordable...</p>
      <!-- More renewables content -->
    `;
  }

  getPolicyContent() {
    return `
      <h4>Policy and Personal Impact</h4>
      <p>Individual actions combined with policy changes create the biggest impact...</p>
      <!-- More policy content -->
    `;
  }

  getDefaultArticleContent() {
    return `
      <h4>Article Content</h4>
      <p>This is a sample article about energy awareness and personal impact.</p>
    `;
  }

  takeQuiz() {
    app.navigate('quizzes');
    const modal = bootstrap.Modal.getInstance(document.getElementById('articleModal'));
    modal.hide();
  }

  getMockContent() {
    return [
      {
        id: 1,
        title: 'Energy Efficiency at Home',
        summary: 'Learn simple ways to reduce your home energy consumption and save money on utility bills.',
        category: 'home',
        type: 'article',
        readTime: '5 min'
      },
      {
        id: 2,
        title: 'Sustainable Transportation Options',
        summary: 'Explore eco-friendly ways to get around and reduce your transportation carbon footprint.',
        category: 'transportation',
        type: 'article',
        readTime: '7 min'
      },
      {
        id: 3,
        title: 'Understanding Renewable Energy',
        summary: 'Discover the different types of clean energy sources and how they work.',
        category: 'renewables',
        type: 'article',
        readTime: '6 min'
      },
      {
        id: 4,
        title: 'Climate Policy and Personal Action',
        summary: 'Learn how individual choices combine with policy changes to create real impact.',
        category: 'policy',
        type: 'article',
        readTime: '8 min'
      },
      {
        id: 5,
        title: 'Energy-Saving Appliances Guide',
        summary: 'Choose the right appliances to maximize energy efficiency in your home.',
        category: 'home',
        type: 'guide',
        readTime: '10 min'
      },
      {
        id: 6,
        title: 'Public Transportation Benefits',
        summary: 'Why choosing public transit is one of the best decisions for the environment.',
        category: 'transportation',
        type: 'article',
        readTime: '4 min'
      }
    ];
  }
}

// Update the main app's education page render method
if (window.app) {
  window.app.renderEducationPage = function() {
    window.educationPage = new EducationPage();
    return ''; // Content is rendered directly to #app
  };
}
