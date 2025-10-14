/**
 * EnergyAware - Carbon Footprint Calculator
 * Simple and detailed calculator versions
 */

class CalculatorPage {
  constructor() {
    console.log('CalculatorPage constructor called');
    this.currentMode = 'simple'; // 'simple' or 'detailed'
    this.calculationResult = null;
    this.init();
  }

  init() {
    console.log('CalculatorPage init called');
    this.render();
  }

  render() {
    console.log('CalculatorPage render called');
    const app = document.getElementById('app');
    
    if (!app) {
      console.error('App element not found!');
      return;
    }
    
    console.log('Setting app innerHTML');
    app.innerHTML = `
      <div class="container py-5">
        <!-- Header -->
        <div class="row mb-5">
          <div class="col-12 text-center">
            <h1 class="display-5 fw-bold text-energy-primary mb-3">
              <i class="bi bi-calculator-fill me-3"></i>
              Carbon Footprint Calculator
            </h1>
            <p class="lead text-muted">
              Discover your personal energy impact and get personalized recommendations to reduce it
            </p>
          </div>
        </div>

        <!-- Mode Selector -->
        <div class="row mb-4">
          <div class="col-12">
            <div class="calculator-section text-center">
              <h4 class="mb-4">Choose Your Calculation Mode</h4>
              <div class="d-flex justify-content-center gap-3">
                <button class="btn btn-light btn-lg ${this.currentMode === 'simple' ? 'active' : ''}" 
                        onclick="calculatorPage.setMode('simple')">
                  <i class="bi bi-speedometer2 me-2"></i>
                  Simple Calculator
                  <small class="d-block mt-1">Quick estimate</small>
                </button>
                <button class="btn btn-light btn-lg ${this.currentMode === 'detailed' ? 'active' : ''}" 
                        onclick="calculatorPage.setMode('detailed')">
                  <i class="bi bi-sliders me-2"></i>
                  Detailed Calculator
                  <small class="d-block mt-1">Comprehensive analysis</small>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Calculator Form -->
        <div class="row">
          <div class="col-lg-8 mx-auto">
            <div class="energy-card p-4">
              <div id="calculator-form">
                ${this.renderCalculatorForm()}
              </div>
            </div>
          </div>
        </div>

        <!-- Results Section -->
        <div id="results-section" class="row mt-4" style="display: none;">
          <div class="col-12">
            ${this.renderResults()}
          </div>
        </div>
      </div>
    `;
    
    console.log('App innerHTML set, setting up event listeners');
    // Set up event listeners after rendering
    this.setupEventListeners();
    console.log('CalculatorPage render complete');
  }

  setMode(mode) {
    this.currentMode = mode;
    // Update the form content without re-rendering everything
    const formContainer = document.getElementById('calculator-form');
    if (formContainer) {
      formContainer.innerHTML = this.renderCalculatorForm();
      this.setupEventListeners();
    }
  }

  renderCalculatorForm() {
    if (this.currentMode === 'simple') {
      return this.renderSimpleForm();
    } else {
      return this.renderDetailedForm();
    }
  }

  renderSimpleForm() {
    return `
      <div class="text-center mb-4">
        <h3><i class="bi bi-speedometer2 me-2"></i>Simple Calculator</h3>
        <p class="text-muted">Quick questions to estimate your carbon footprint</p>
      </div>

      <form id="simple-calculator-form">
        <!-- Transportation -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-car-front me-2"></i>Transportation</h5>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">How do you usually get around?</label>
              <select class="form-select calculator-input" name="transportation_type" required>
                <option value="">Select primary mode</option>
                <option value="car_heavy">Drive everywhere (20+ miles/day)</option>
                <option value="car_moderate">Drive regularly (10-20 miles/day)</option>
                <option value="car_light">Drive occasionally (<10 miles/day)</option>
                <option value="public">Use public transportation</option>
                <option value="walk_bike">Walk, bike, or work from home</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">How often do you fly?</label>
              <select class="form-select calculator-input" name="flying_frequency" required>
                <option value="">Select frequency</option>
                <option value="never">Never</option>
                <option value="rarely">1-2 times per year</option>
                <option value="occasionally">3-5 times per year</option>
                <option value="frequently">6+ times per year</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Home Energy -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-house me-2"></i>Home Energy</h5>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Your home size</label>
              <select class="form-select calculator-input" name="home_size" required>
                <option value="">Select home size</option>
                <option value="small">Small (1-2 bedrooms)</option>
                <option value="medium">Medium (3-4 bedrooms)</option>
                <option value="large">Large (5+ bedrooms)</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Energy efficiency level</label>
              <select class="form-select calculator-input" name="energy_efficiency" required>
                <option value="">Select efficiency</option>
                <option value="poor">Poor (old appliances, poor insulation)</option>
                <option value="average">Average (some efficient appliances)</option>
                <option value="good">Good (mostly efficient appliances)</option>
                <option value="excellent">Excellent (all efficient, solar panels)</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Diet -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-egg me-2"></i>Diet</h5>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Your diet type</label>
              <select class="form-select calculator-input" name="diet_type" required>
                <option value="">Select diet</option>
                <option value="vegan">Vegan (no animal products)</option>
                <option value="vegetarian">Vegetarian (no meat)</option>
                <option value="low_meat">Low meat (meat 1-2 times/week)</option>
                <option value="moderate_meat">Moderate meat (meat 3-4 times/week)</option>
                <option value="high_meat">High meat (meat daily)</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Food waste level</label>
              <select class="form-select calculator-input" name="food_waste" required>
                <option value="">Select waste level</option>
                <option value="minimal">Minimal waste</option>
                <option value="some">Some waste</option>
                <option value="moderate">Moderate waste</option>
                <option value="high">High waste</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Shopping -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-bag me-2"></i>Shopping Habits</h5>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Shopping frequency</label>
              <select class="form-select calculator-input" name="shopping_frequency" required>
                <option value="">Select frequency</option>
                <option value="minimal">Minimal (only necessities)</option>
                <option value="occasional">Occasional (few items/month)</option>
                <option value="regular">Regular (several items/month)</option>
                <option value="frequent">Frequent (many items/month)</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Do you buy second-hand items?</label>
              <select class="form-select calculator-input" name="second_hand" required>
                <option value="">Select preference</option>
                <option value="always">Always prefer second-hand</option>
                <option value="often">Often buy second-hand</option>
                <option value="sometimes">Sometimes buy second-hand</option>
                <option value="rarely">Rarely buy second-hand</option>
              </select>
            </div>
          </div>
        </div>

        <div class="text-center">
          <button type="submit" class="btn btn-primary btn-lg interactive-btn">
            <i class="bi bi-calculator me-2"></i>Calculate My Footprint
          </button>
          <button type="button" class="btn btn-outline-secondary btn-sm ms-3" onclick="calculatorPage.testCalculation()">
            <i class="bi bi-bug me-1"></i>Test
          </button>
        </div>
      </form>
    `;
  }

  renderDetailedForm() {
    return `
      <div class="text-center mb-4">
        <h3><i class="bi bi-sliders me-2"></i>Detailed Calculator</h3>
        <p class="text-muted">Comprehensive analysis with specific data points</p>
      </div>

      <form id="detailed-calculator-form">
        <!-- Transportation Details -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-car-front me-2"></i>Transportation Details</h5>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Miles driven per day</label>
              <input type="number" class="form-control calculator-input" name="miles_per_day" 
                     placeholder="e.g., 25" min="0" step="0.1">
            </div>
            <div class="col-md-4">
              <label class="form-label">Vehicle fuel efficiency (MPG)</label>
              <input type="number" class="form-control calculator-input" name="vehicle_mpg" 
                     placeholder="e.g., 25" min="0" step="0.1">
            </div>
            <div class="col-md-4">
              <label class="form-label">Vehicle fuel type</label>
              <select class="form-select calculator-input" name="fuel_type">
                <option value="gasoline">Gasoline</option>
                <option value="diesel">Diesel</option>
                <option value="hybrid">Hybrid</option>
                <option value="electric">Electric</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Public transportation miles/month</label>
              <input type="number" class="form-control calculator-input" name="public_transport_miles" 
                     placeholder="e.g., 200" min="0" step="1">
            </div>
            <div class="col-md-6">
              <label class="form-label">Flights per year (round trips)</label>
              <input type="number" class="form-control calculator-input" name="flights_per_year" 
                     placeholder="e.g., 2" min="0" step="1">
            </div>
          </div>
        </div>

        <!-- Home Energy Details -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-house me-2"></i>Home Energy Details</h5>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Monthly electricity bill ($)</label>
              <input type="number" class="form-control calculator-input" name="electricity_bill" 
                     placeholder="e.g., 120" min="0" step="0.01">
            </div>
            <div class="col-md-4">
              <label class="form-label">Monthly gas bill ($)</label>
              <input type="number" class="form-control calculator-input" name="gas_bill" 
                     placeholder="e.g., 80" min="0" step="0.01">
            </div>
            <div class="col-md-4">
              <label class="form-label">Home square footage</label>
              <input type="number" class="form-control calculator-input" name="home_sqft" 
                     placeholder="e.g., 2000" min="0" step="1">
            </div>
            <div class="col-md-6">
              <label class="form-label">Heating system type</label>
              <select class="form-select calculator-input" name="heating_system">
                <option value="natural_gas">Natural Gas</option>
                <option value="electric">Electric</option>
                <option value="oil">Oil</option>
                <option value="heat_pump">Heat Pump</option>
                <option value="solar">Solar</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Air conditioning usage</label>
              <select class="form-select calculator-input" name="ac_usage">
                <option value="none">No AC</option>
                <option value="occasional">Occasional use</option>
                <option value="moderate">Moderate use</option>
                <option value="heavy">Heavy use (always on)</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Diet Details -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-egg me-2"></i>Diet Details</h5>
          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label">Beef consumption (servings/week)</label>
              <input type="number" class="form-control calculator-input" name="beef_servings" 
                     placeholder="e.g., 2" min="0" step="0.5">
            </div>
            <div class="col-md-4">
              <label class="form-label">Chicken consumption (servings/week)</label>
              <input type="number" class="form-control calculator-input" name="chicken_servings" 
                     placeholder="e.g., 3" min="0" step="0.5">
            </div>
            <div class="col-md-4">
              <label class="form-label">Dairy consumption (servings/day)</label>
              <input type="number" class="form-control calculator-input" name="dairy_servings" 
                     placeholder="e.g., 2" min="0" step="0.5">
            </div>
            <div class="col-md-6">
              <label class="form-label">Organic food percentage</label>
              <select class="form-select calculator-input" name="organic_percentage">
                <option value="0">0%</option>
                <option value="25">25%</option>
                <option value="50">50%</option>
                <option value="75">75%</option>
                <option value="100">100%</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label">Local food percentage</label>
              <select class="form-select calculator-input" name="local_percentage">
                <option value="0">0%</option>
                <option value="25">25%</option>
                <option value="50">50%</option>
                <option value="75">75%</option>
                <option value="100">100%</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Waste and Recycling -->
        <div class="calculator-section mb-4">
          <h5><i class="bi bi-recycle me-2"></i>Waste and Recycling</h5>
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label">Trash bags per week</label>
              <input type="number" class="form-control calculator-input" name="trash_bags" 
                     placeholder="e.g., 2" min="0" step="0.5">
            </div>
            <div class="col-md-6">
              <label class="form-label">Recycling participation</label>
              <select class="form-select calculator-input" name="recycling_level">
                <option value="none">No recycling</option>
                <option value="basic">Basic recycling</option>
                <option value="comprehensive">Comprehensive recycling</option>
                <option value="zero_waste">Zero waste lifestyle</option>
              </select>
            </div>
          </div>
        </div>

        <div class="text-center">
          <button type="submit" class="btn btn-primary btn-lg interactive-btn">
            <i class="bi bi-calculator me-2"></i>Calculate My Detailed Footprint
          </button>
        </div>
      </form>
    `;
  }

  renderResults() {
    if (!this.calculationResult) return '';

    const result = this.calculationResult;
    const score = result.score || 50;
    const scoreClass = score >= 80 ? 'carbon-low' : score >= 60 ? 'carbon-medium' : 'carbon-high';

    return `
      <div class="energy-card p-4">
        <div class="row">
          <div class="col-md-4 text-center mb-4">
            <div class="carbon-score-display">
              <div class="position-relative d-inline-block">
                <canvas id="carbonScoreChart" width="200" height="200"></canvas>
                <div class="position-absolute top-50 start-50 translate-middle text-center">
                  <h2 class="mb-0 ${scoreClass}">${result.totalCO2 || 0}</h2>
                  <small class="text-muted">kg CO2/year</small>
                </div>
              </div>
              <h4 class="mt-3 ${scoreClass}">Your Score: ${score}/100</h4>
              <p class="text-muted">${this.getScoreDescription(score)}</p>
            </div>
          </div>
          
          <div class="col-md-8">
            <h4>Your Carbon Footprint Breakdown</h4>
            <div class="row g-3 mb-4">
              <div class="col-6">
                <div class="energy-card p-3 text-center">
                  <h6 class="text-primary">Transportation</h6>
                  <h5 class="mb-0">${result.breakdown?.transportation || 0} kg</h5>
                </div>
              </div>
              <div class="col-6">
                <div class="energy-card p-3 text-center">
                  <h6 class="text-info">Electricity</h6>
                  <h5 class="mb-0">${result.breakdown?.electricity || 0} kg</h5>
                </div>
              </div>
              <div class="col-6">
                <div class="energy-card p-3 text-center">
                  <h6 class="text-warning">Diet</h6>
                  <h5 class="mb-0">${result.breakdown?.diet || 0} kg</h5>
                </div>
              </div>
              <div class="col-6">
                <div class="energy-card p-3 text-center">
                  <h6 class="text-success">Housing</h6>
                  <h5 class="mb-0">${result.breakdown?.housing || 0} kg</h5>
                </div>
              </div>
            </div>

            <h5>Personalized Recommendations</h5>
            <div class="recommendations">
              ${(result.recommendations || []).map(rec => `
                <div class="alert alert-info d-flex align-items-center">
                  <i class="bi bi-lightbulb me-3"></i>
                  <span>${rec}</span>
                </div>
              `).join('')}
            </div>

            <div class="text-center mt-4">
              <button class="btn btn-success me-3" onclick="calculatorPage.saveResult()">
                <i class="bi bi-save me-2"></i>Save Result
              </button>
              <button class="btn btn-outline-primary" onclick="calculatorPage.shareResult()">
                <i class="bi bi-share me-2"></i>Share Result
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  getScoreDescription(score) {
    if (score >= 90) return 'Excellent! You\'re a true environmental champion!';
    if (score >= 80) return 'Great job! You\'re doing well with energy conservation.';
    if (score >= 70) return 'Good start! There\'s room for improvement.';
    if (score >= 60) return 'Average. Consider making some changes.';
    return 'There\'s significant room for improvement.';
  }

  async calculateFootprint() {
    console.log('calculateFootprint called, mode:', this.currentMode);
    
    const formId = this.currentMode === 'simple' ? 'simple-calculator-form' : 'detailed-calculator-form';
    const form = document.getElementById(formId);
    
    if (!form) {
      console.error('Form not found:', formId);
      alert('Form not found. Please refresh the page.');
      return;
    }
    
    const formData = new FormData(form);
    
    // Convert form data to object
    const data = {};
    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    console.log('Form data:', data);

    // Check if required fields are filled
    const requiredFields = this.currentMode === 'simple' 
      ? ['transportation_type', 'flying_frequency', 'home_size', 'energy_efficiency', 'diet_type', 'food_waste', 'shopping_frequency', 'second_hand']
      : ['miles_per_day', 'vehicle_mpg', 'fuel_type'];

    const missingFields = requiredFields.filter(field => !data[field]);
    if (missingFields.length > 0) {
      console.log('Missing required fields:', missingFields);
      alert('Please fill in all required fields: ' + missingFields.join(', '));
      return;
    }

    try {
      console.log('Starting calculation...');
      
      // Use mock calculation directly for now
      const result = this.mockCalculateCarbonFootprint(data);
      
      console.log('Calculation result:', result);
      
      this.calculationResult = result;
      this.displayResults();
      
      console.log('Results displayed successfully');
      
    } catch (error) {
      console.error('Calculation error:', error);
      alert('An error occurred during calculation: ' + error.message);
    }
  }

  mockCalculateCarbonFootprint(data) {
    console.log('Running mock calculation with data:', data);
    
    // Simple carbon footprint calculation
    let totalCO2 = 0;
    
    // Transportation
    if (data.transportation_type) {
      const transportFactors = {
        'car_heavy': 8000,
        'car_moderate': 5000,
        'car_light': 2000,
        'public': 1000,
        'walk_bike': 0
      };
      totalCO2 += transportFactors[data.transportation_type] || 0;
    }
    
    // Flying
    if (data.flying_frequency) {
      const flyingFactors = {
        'never': 0,
        'rarely': 1000,
        'occasionally': 3000,
        'frequently': 8000
      };
      totalCO2 += flyingFactors[data.flying_frequency] || 0;
    }
    
    // Home
    if (data.home_size) {
      const homeFactors = {
        'small': 2000,
        'medium': 4000,
        'large': 6000
      };
      totalCO2 += homeFactors[data.home_size] || 0;
    }
    
    // Energy efficiency
    if (data.energy_efficiency) {
      const efficiencyFactors = {
        'poor': 2000,
        'average': 1000,
        'good': 500,
        'excellent': 0
      };
      totalCO2 += efficiencyFactors[data.energy_efficiency] || 0;
    }
    
    // Diet
    if (data.diet_type) {
      const dietFactors = {
        'vegan': 1500,
        'vegetarian': 2500,
        'low_meat': 3300,
        'moderate_meat': 4500,
        'high_meat': 7200
      };
      totalCO2 += dietFactors[data.diet_type] || 0;
    }
    
    // Calculate score (lower CO2 = higher score)
    let score = 100 - Math.min(totalCO2 / 200, 100);
    if (score < 0) score = 0;
    
    const result = {
      totalCO2: Math.round(totalCO2),
      score: Math.round(score),
      breakdown: {
        transportation: Math.round((data.transportation_type ? this.getTransportFactor(data.transportation_type) : 0) + 
                                 (data.flying_frequency ? this.getFlyingFactor(data.flying_frequency) : 0)),
        home: Math.round((data.home_size ? this.getHomeFactor(data.home_size) : 0) + 
                        (data.energy_efficiency ? this.getEfficiencyFactor(data.energy_efficiency) : 0)),
        diet: Math.round(data.diet_type ? this.getDietFactor(data.diet_type) : 0)
      },
      recommendations: this.generateRecommendations(totalCO2)
    };
    
    console.log('Mock calculation complete:', result);
    return result;
  }

  getTransportFactor(type) {
    const factors = {
      'car_heavy': 8000,
      'car_moderate': 5000,
      'car_light': 2000,
      'public': 1000,
      'walk_bike': 0
    };
    return factors[type] || 0;
  }

  getFlyingFactor(frequency) {
    const factors = {
      'never': 0,
      'rarely': 1000,
      'occasionally': 3000,
      'frequently': 8000
    };
    return factors[frequency] || 0;
  }

  getHomeFactor(size) {
    const factors = {
      'small': 2000,
      'medium': 4000,
      'large': 6000
    };
    return factors[size] || 0;
  }

  getEfficiencyFactor(efficiency) {
    const factors = {
      'poor': 2000,
      'average': 1000,
      'good': 500,
      'excellent': 0
    };
    return factors[efficiency] || 0;
  }

  getDietFactor(type) {
    const factors = {
      'vegan': 1500,
      'vegetarian': 2500,
      'low_meat': 3300,
      'moderate_meat': 4500,
      'high_meat': 7200
    };
    return factors[type] || 0;
  }

  generateRecommendations(totalCO2) {
    const recommendations = [];
    
    if (totalCO2 > 15000) {
      recommendations.push('Consider reducing meat consumption');
      recommendations.push('Use public transportation more often');
      recommendations.push('Switch to energy-efficient appliances');
    } else if (totalCO2 > 10000) {
      recommendations.push('Try carpooling or biking to work');
      recommendations.push('Unplug electronics when not in use');
      recommendations.push('Consider renewable energy options');
    } else {
      recommendations.push('Great job! You\'re already energy conscious');
      recommendations.push('Share your tips with friends and family');
    }
    
    return recommendations;
  }

  displayResults() {
    document.getElementById('results-section').style.display = 'block';
    document.getElementById('results-section').innerHTML = this.renderResults();
    
    // Create score chart
    this.createScoreChart();
    
    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
  }

  createScoreChart() {
    const canvas = document.getElementById('carbonScoreChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const result = this.calculationResult;
    const score = result.score || 50;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background circle
    ctx.beginPath();
    ctx.arc(100, 100, 80, 0, 2 * Math.PI);
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 10;
    ctx.stroke();
    
    // Draw progress circle
    const progress = score / 100;
    ctx.beginPath();
    ctx.arc(100, 100, 80, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * progress);
    ctx.strokeStyle = score >= 80 ? '#28a745' : score >= 60 ? '#ffc107' : '#dc3545';
    ctx.lineWidth = 10;
    ctx.stroke();
  }

  async saveResult() {
    if (!app.isAuthenticated) {
      app.showAlert('Please login to save your results', 'warning');
      app.showLoginModal();
      return;
    }

    try {
      const response = await dataManager.saveCarbonFootprintResult(
        app.currentUser.id,
        this.calculationResult
      );

      if (response.success) {
        app.showAlert('Result saved successfully!', 'success');
      } else {
        app.showAlert('Failed to save result', 'danger');
      }
    } catch (error) {
      console.error('Save error:', error);
      app.showAlert('Error saving result', 'danger');
    }
  }

  shareResult() {
    const result = this.calculationResult;
    const score = result.score || 50;
    
    const shareText = `I just calculated my carbon footprint with EnergyAware! 
    My score: ${score}/100 (${result.totalCO2} kg CO2/year)
    Check yours out at EnergyAware.com!`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Carbon Footprint',
        text: shareText
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText).then(() => {
        app.showAlert('Result copied to clipboard!', 'success');
      });
    }
  }

  testCalculation() {
    console.log('Running test calculation...');
    
    // Fill form with test data
    const formId = this.currentMode === 'simple' ? 'simple-calculator-form' : 'detailed-calculator-form';
    const form = document.getElementById(formId);
    
    if (!form) {
      app.showAlert('Form not found for testing', 'danger');
      return;
    }

    // Fill with sample data based on mode
    if (this.currentMode === 'simple') {
      form.querySelector('[name="transportation_type"]').value = 'car_moderate';
      form.querySelector('[name="flying_frequency"]').value = 'rarely';
      form.querySelector('[name="home_size"]').value = 'medium';
      form.querySelector('[name="energy_efficiency"]').value = 'average';
      form.querySelector('[name="diet_type"]').value = 'moderate_meat';
      form.querySelector('[name="food_waste"]').value = 'some';
      form.querySelector('[name="shopping_frequency"]').value = 'regular';
      form.querySelector('[name="second_hand"]').value = 'sometimes';
    } else {
      form.querySelector('[name="miles_per_day"]').value = '25';
      form.querySelector('[name="vehicle_mpg"]').value = '28';
      form.querySelector('[name="fuel_type"]').value = 'gasoline';
      form.querySelector('[name="public_transport_miles"]').value = '50';
      form.querySelector('[name="flights_per_year"]').value = '2';
      form.querySelector('[name="electricity_bill"]').value = '120';
      form.querySelector('[name="gas_bill"]').value = '80';
      form.querySelector('[name="home_sqft"]').value = '2000';
      form.querySelector('[name="heating_system"]').value = 'natural_gas';
      form.querySelector('[name="ac_usage"]').value = 'moderate';
      form.querySelector('[name="beef_servings"]').value = '2';
      form.querySelector('[name="chicken_servings"]').value = '3';
      form.querySelector('[name="dairy_servings"]').value = '2';
      form.querySelector('[name="organic_percentage"]').value = '25';
      form.querySelector('[name="local_percentage"]').value = '50';
      form.querySelector('[name="trash_bags"]').value = '2';
      form.querySelector('[name="recycling_level"]').value = 'comprehensive';
    }

    app.showAlert('Form filled with test data. Now calculating...', 'info');
    
    // Trigger calculation
    setTimeout(() => {
      this.calculateFootprint();
    }, 500);
  }

  // Event listeners
  setupEventListeners() {
    // Remove existing listeners to prevent duplicates
    const existingListeners = document.querySelectorAll('[data-calculator-listener]');
    existingListeners.forEach(el => el.removeAttribute('data-calculator-listener'));

    // Add event listeners with proper binding
    setTimeout(() => {
      const simpleForm = document.getElementById('simple-calculator-form');
      const detailedForm = document.getElementById('detailed-calculator-form');
      
      if (simpleForm) {
        simpleForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.calculateFootprint();
        });
        simpleForm.setAttribute('data-calculator-listener', 'true');
      }
      
      if (detailedForm) {
        detailedForm.addEventListener('submit', (e) => {
          e.preventDefault();
          this.calculateFootprint();
        });
        detailedForm.setAttribute('data-calculator-listener', 'true');
      }
    }, 100);
  }
}

// Update the main app's calculator page render method
if (window.app) {
  window.app.renderCalculatorPage = function() {
    window.calculatorPage = new CalculatorPage();
    return ''; // Content is rendered directly to #app
  };
}

// Setup event listeners when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  if (window.calculatorPage) {
    window.calculatorPage.setupEventListeners();
  }
});
