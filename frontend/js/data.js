/**
 * EnergyAware - Data Management
 * Handles data storage, API calls, and local caching
 */

class EnergyAwareDataManager {
  constructor() {
    this.apiBaseUrl = 'http://localhost:5000/api'; // .NET API URL
    this.localStoragePrefix = 'energyaware_';
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
  }

  /**
   * Generic API call method
   */
  async apiCall(endpoint, options = {}) {
    const url = `${this.apiBaseUrl}${endpoint}`;
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': this.getAuthToken()
      }
    };

    const config = { ...defaultOptions, ...options };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API call failed: ${endpoint}`, error);
      throw error;
    }
  }

  /**
   * Get authentication token
   */
  getAuthToken() {
    const user = JSON.parse(localStorage.getItem('energyaware_user') || '{}');
    return user.token ? `Bearer ${user.token}` : '';
  }

  /**
   * Cache management
   */
  setCache(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  getCache(key) {
    const cached = this.cache.get(key);
    if (cached && (Date.now() - cached.timestamp) < this.cacheTimeout) {
      return cached.data;
    }
    this.cache.delete(key);
    return null;
  }

  /**
   * User management
   */
  async registerUser(userData) {
    try {
      const response = await this.apiCall('/users/register', {
        method: 'POST',
        body: JSON.stringify(userData)
      });
      
      // Store user data locally
      localStorage.setItem('energyaware_user', JSON.stringify(response.user));
      
      return response;
    } catch (error) {
      // Fallback to mock data if API is not available
      console.warn('API not available, using mock registration');
      return this.mockRegisterUser(userData);
    }
  }

  async loginUser(email, password) {
    try {
      const response = await this.apiCall('/users/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      
      // Store user data locally
      localStorage.setItem('energyaware_user', JSON.stringify(response.user));
      
      return response;
    } catch (error) {
      // Fallback to mock data if API is not available
      console.warn('API not available, using mock login');
      return this.mockLoginUser(email, password);
    }
  }

  async updateUserProfile(userId, updates) {
    try {
      const response = await this.apiCall(`/users/${userId}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
      
      // Update local user data
      const currentUser = JSON.parse(localStorage.getItem('energyaware_user') || '{}');
      const updatedUser = { ...currentUser, ...updates };
      localStorage.setItem('energyaware_user', JSON.stringify(updatedUser));
      
      return response;
    } catch (error) {
      console.warn('API not available, using mock update');
      return this.mockUpdateUserProfile(userId, updates);
    }
  }

  /**
   * Carbon footprint calculator
   */
  async calculateCarbonFootprint(calculatorData) {
    try {
      const response = await this.apiCall('/calculator/carbon-footprint', {
        method: 'POST',
        body: JSON.stringify(calculatorData)
      });
      
      return response;
    } catch (error) {
      console.warn('API not available, using mock calculation');
      return this.mockCalculateCarbonFootprint(calculatorData);
    }
  }

  async saveCarbonFootprintResult(userId, result) {
    try {
      const response = await this.apiCall('/calculator/save-result', {
        method: 'POST',
        body: JSON.stringify({ userId, result })
      });
      
      return response;
    } catch (error) {
      console.warn('API not available, using mock save');
      return this.mockSaveCarbonFootprintResult(userId, result);
    }
  }

  /**
   * Educational content
   */
  async getEducationalContent(category = null) {
    const cacheKey = `education_${category || 'all'}`;
    const cached = this.getCache(cacheKey);
    if (cached) return cached;

    try {
      const endpoint = category ? `/education/content/${category}` : '/education/content';
      const response = await this.apiCall(endpoint);
      
      this.setCache(cacheKey, response);
      return response;
    } catch (error) {
      console.warn('API not available, using mock content');
      return this.mockGetEducationalContent(category);
    }
  }

  async getArticles(category = null) {
    try {
      const endpoint = category ? `/education/articles/${category}` : '/education/articles';
      const response = await this.apiCall(endpoint);
      
      return response;
    } catch (error) {
      console.warn('API not available, using mock articles');
      return this.mockGetArticles(category);
    }
  }

  /**
   * Quizzes and lessons
   */
  async getQuizzes(category = null) {
    const cacheKey = `quizzes_${category || 'all'}`;
    const cached = this.getCache(cacheKey);
    if (cached) return cached;

    try {
      const endpoint = category ? `/quizzes/${category}` : '/quizzes';
      const response = await this.apiCall(endpoint);
      
      this.setCache(cacheKey, response);
      return response;
    } catch (error) {
      console.warn('API not available, using mock quizzes');
      return this.mockGetQuizzes(category);
    }
  }

  async submitQuizResult(userId, quizId, answers, score) {
    try {
      const response = await this.apiCall('/quizzes/submit', {
        method: 'POST',
        body: JSON.stringify({ userId, quizId, answers, score })
      });
      
      return response;
    } catch (error) {
      console.warn('API not available, using mock submission');
      return this.mockSubmitQuizResult(userId, quizId, answers, score);
    }
  }

  /**
   * Leaderboard
   */
  async getLeaderboard(filters = {}) {
    const cacheKey = `leaderboard_${JSON.stringify(filters)}`;
    const cached = this.getCache(cacheKey);
    if (cached) return cached;

    try {
      const queryParams = new URLSearchParams(filters).toString();
      const endpoint = `/leaderboard${queryParams ? '?' + queryParams : ''}`;
      const response = await this.apiCall(endpoint);
      
      this.setCache(cacheKey, response);
      return response;
    } catch (error) {
      console.warn('API not available, using mock leaderboard');
      return this.mockGetLeaderboard(filters);
    }
  }

  /**
   * Admin dashboard
   */
  async getAdminAnalytics() {
    try {
      const response = await this.apiCall('/admin/analytics');
      return response;
    } catch (error) {
      console.warn('API not available, using mock analytics');
      return this.mockGetAdminAnalytics();
    }
  }

  async getUserEngagementStats() {
    try {
      const response = await this.apiCall('/admin/engagement');
      return response;
    } catch (error) {
      console.warn('API not available, using mock engagement stats');
      return this.mockGetUserEngagementStats();
    }
  }

  async getCarbonReductionTrends() {
    try {
      const response = await this.apiCall('/admin/carbon-trends');
      return response;
    } catch (error) {
      console.warn('API not available, using mock carbon trends');
      return this.mockGetCarbonReductionTrends();
    }
  }

  /**
   * Mock data methods (fallback when API is not available)
   */
  mockRegisterUser(userData) {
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

    const users = JSON.parse(localStorage.getItem('energyaware_users') || '[]');
    users.push(newUser);
    localStorage.setItem('energyaware_users', JSON.stringify(users));

    return { success: true, user: newUser };
  }

  mockLoginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('energyaware_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      return { success: true, user };
    } else {
      return { success: false, message: 'Invalid email or password.' };
    }
  }

  mockUpdateUserProfile(userId, updates) {
    const currentUser = JSON.parse(localStorage.getItem('energyaware_user') || '{}');
    const updatedUser = { ...currentUser, ...updates };
    localStorage.setItem('energyaware_user', JSON.stringify(updatedUser));
    
    return { success: true, user: updatedUser };
  }

  mockCalculateCarbonFootprint(data) {
    // Simple carbon footprint calculation
    let totalCO2 = 0;
    
    // Transportation
    if (data.transportation) {
      totalCO2 += (data.transportation.milesPerDay || 0) * 0.4; // kg CO2 per mile
    }
    
    // Electricity
    if (data.electricity) {
      totalCO2 += (data.electricity.kwhPerMonth || 0) * 0.4; // kg CO2 per kWh
    }
    
    // Diet
    if (data.diet) {
      const dietMultiplier = {
        'vegan': 1.5,
        'vegetarian': 2.5,
        'low-meat': 3.3,
        'moderate-meat': 4.5,
        'high-meat': 7.2
      };
      totalCO2 += (dietMultiplier[data.diet.type] || 3.3) * 365; // kg CO2 per year
    }
    
    // Housing
    if (data.housing) {
      totalCO2 += (data.housing.squareFeet || 0) * 0.1; // kg CO2 per sq ft per year
    }
    
    const result = {
      totalCO2: Math.round(totalCO2),
      breakdown: {
        transportation: Math.round((data.transportation?.milesPerDay || 0) * 0.4),
        electricity: Math.round((data.electricity?.kwhPerMonth || 0) * 0.4),
        diet: Math.round((data.diet?.type ? this.getDietMultiplier(data.diet.type) : 3.3) * 365),
        housing: Math.round((data.housing?.squareFeet || 0) * 0.1)
      },
      recommendations: this.generateRecommendations(totalCO2, data),
      score: this.calculateScore(totalCO2)
    };
    
    return { success: true, result };
  }

  getDietMultiplier(type) {
    const multipliers = {
      'vegan': 1.5,
      'vegetarian': 2.5,
      'low-meat': 3.3,
      'moderate-meat': 4.5,
      'high-meat': 7.2
    };
    return multipliers[type] || 3.3;
  }

  generateRecommendations(totalCO2, data) {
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

  calculateScore(totalCO2) {
    // Lower CO2 = higher score
    if (totalCO2 < 5000) return 95;
    if (totalCO2 < 8000) return 85;
    if (totalCO2 < 12000) return 70;
    if (totalCO2 < 18000) return 50;
    return 25;
  }

  mockSaveCarbonFootprintResult(userId, result) {
    const results = JSON.parse(localStorage.getItem('energyaware_carbon_results') || '[]');
    results.push({
      id: Date.now(),
      userId,
      result,
      date: new Date().toISOString()
    });
    localStorage.setItem('energyaware_carbon_results', JSON.stringify(results));
    
    return { success: true };
  }

  mockGetEducationalContent(category) {
    // Mock educational content
    const content = {
      'home': [
        {
          id: 1,
          title: 'Energy Efficiency at Home',
          summary: 'Learn simple ways to reduce your home energy consumption.',
          category: 'home',
          type: 'article',
          readTime: '5 min'
        }
      ],
      'transportation': [
        {
          id: 2,
          title: 'Sustainable Transportation Options',
          summary: 'Explore eco-friendly ways to get around.',
          category: 'transportation',
          type: 'article',
          readTime: '7 min'
        }
      ],
      'renewables': [
        {
          id: 3,
          title: 'Understanding Renewable Energy',
          summary: 'Discover the different types of clean energy sources.',
          category: 'renewables',
          type: 'article',
          readTime: '6 min'
        }
      ]
    };
    
    return {
      success: true,
      content: category ? (content[category] || []) : Object.values(content).flat()
    };
  }

  mockGetQuizzes(category) {
    const quizzes = {
      'general': [
        {
          id: 1,
          title: 'Energy Basics Quiz',
          description: 'Test your knowledge of energy fundamentals',
          questions: 10,
          category: 'general'
        }
      ],
      'home': [
        {
          id: 2,
          title: 'Home Energy Efficiency',
          description: 'How much do you know about saving energy at home?',
          questions: 8,
          category: 'home'
        }
      ]
    };
    
    return {
      success: true,
      quizzes: category ? (quizzes[category] || []) : Object.values(quizzes).flat()
    };
  }

  mockGetLeaderboard(filters) {
    const mockUsers = [
      { id: 1, name: 'Eco Warrior', state: 'California', age: '26-35', carbonScore: 4500, rank: 1 },
      { id: 2, name: 'Green Living', state: 'Oregon', age: '18-25', carbonScore: 5200, rank: 2 },
      { id: 3, name: 'Energy Saver', state: 'Washington', age: '36-50', carbonScore: 5800, rank: 3 }
    ];
    
    let filteredUsers = mockUsers;
    
    if (filters.state) {
      filteredUsers = filteredUsers.filter(u => u.state === filters.state);
    }
    
    if (filters.age) {
      filteredUsers = filteredUsers.filter(u => u.age === filters.age);
    }
    
    return {
      success: true,
      leaderboard: filteredUsers,
      totalUsers: mockUsers.length
    };
  }

  mockGetAdminAnalytics() {
    return {
      success: true,
      analytics: {
        totalUsers: 1250,
        activeUsers: 890,
        totalCarbonReduced: 125000, // kg CO2
        averageScore: 72
      }
    };
  }

  mockGetUserEngagementStats() {
    return {
      success: true,
      engagement: {
        dailyActiveUsers: 145,
        weeklyActiveUsers: 890,
        monthlyActiveUsers: 1250,
        averageSessionTime: 12.5, // minutes
        completionRate: 78.5 // percentage
      }
    };
  }

  mockGetCarbonReductionTrends() {
    return {
      success: true,
      trends: {
        monthly: [
          { month: 'Jan', reduction: 8500 },
          { month: 'Feb', reduction: 9200 },
          { month: 'Mar', reduction: 10800 },
          { month: 'Apr', reduction: 12100 }
        ],
        yearly: [
          { year: 2021, reduction: 85000 },
          { year: 2022, reduction: 125000 },
          { year: 2023, reduction: 180000 }
        ]
      }
    };
  }
}

// Create global data manager instance
window.dataManager = new EnergyAwareDataManager();
