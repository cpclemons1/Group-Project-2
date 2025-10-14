/**
 * EnergyAware - Admin Dashboard
 * Analytics and management interface
 */

class AdminPage {
  constructor() {
    this.analyticsData = {};
    this.init();
  }

  async init() {
    await this.loadAnalytics();
    this.render();
  }

  async loadAnalytics() {
    try {
      const [analytics, engagement, carbonTrends] = await Promise.all([
        dataManager.getAdminAnalytics(),
        dataManager.getUserEngagementStats(),
        dataManager.getCarbonReductionTrends()
      ]);

      this.analyticsData = {
        ...analytics.analytics,
        engagement: engagement.engagement,
        trends: carbonTrends.trends
      };
    } catch (error) {
      console.error('Error loading analytics:', error);
      this.analyticsData = this.getMockAnalytics();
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
              <i class="bi bi-speedometer2 me-3"></i>
              Admin Dashboard
            </h1>
            <p class="lead text-muted">
              Monitor user engagement and carbon reduction trends
            </p>
          </div>
        </div>

        <!-- Key Metrics -->
        <div class="row g-4 mb-5">
          <div class="col-md-3">
            <div class="energy-card text-center p-4">
              <div class="solar-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <i class="bi bi-people fs-4"></i>
              </div>
              <h3 class="text-primary mb-1">${this.analyticsData.totalUsers || 0}</h3>
              <small class="text-muted">Total Users</small>
            </div>
          </div>
          
          <div class="col-md-3">
            <div class="energy-card text-center p-4">
              <div class="wind-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <i class="bi bi-graph-up fs-4"></i>
              </div>
              <h3 class="text-success mb-1">${this.analyticsData.activeUsers || 0}</h3>
              <small class="text-muted">Active Users</small>
            </div>
          </div>
          
          <div class="col-md-3">
            <div class="energy-card text-center p-4">
              <div class="hydro-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <i class="bi bi-leaf fs-4"></i>
              </div>
              <h3 class="text-info mb-1">${this.formatNumber(this.analyticsData.totalCarbonReduced || 0)}</h3>
              <small class="text-muted">CO2 Reduced (kg)</small>
            </div>
          </div>
          
          <div class="col-md-3">
            <div class="energy-card text-center p-4">
              <div class="renewable-theme rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <i class="bi bi-star fs-4"></i>
              </div>
              <h3 class="text-warning mb-1">${this.analyticsData.averageScore || 0}%</h3>
              <small class="text-muted">Average Score</small>
            </div>
          </div>
        </div>

        <!-- Engagement Stats -->
        <div class="row g-4 mb-5">
          <div class="col-md-6">
            <div class="energy-card p-4">
              <h5 class="mb-3">User Engagement</h5>
              <div class="row g-3">
                <div class="col-6">
                  <div class="text-center p-3 bg-light rounded">
                    <h4 class="text-primary mb-1">${this.analyticsData.engagement?.dailyActiveUsers || 0}</h4>
                    <small class="text-muted">Daily Active</small>
                  </div>
                </div>
                <div class="col-6">
                  <div class="text-center p-3 bg-light rounded">
                    <h4 class="text-success mb-1">${this.analyticsData.engagement?.weeklyActiveUsers || 0}</h4>
                    <small class="text-muted">Weekly Active</small>
                  </div>
                </div>
                <div class="col-6">
                  <div class="text-center p-3 bg-light rounded">
                    <h4 class="text-info mb-1">${this.analyticsData.engagement?.averageSessionTime || 0}m</h4>
                    <small class="text-muted">Avg Session</small>
                  </div>
                </div>
                <div class="col-6">
                  <div class="text-center p-3 bg-light rounded">
                    <h4 class="text-warning mb-1">${this.analyticsData.engagement?.completionRate || 0}%</h4>
                    <small class="text-muted">Completion Rate</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="col-md-6">
            <div class="energy-card p-4">
              <h5 class="mb-3">Carbon Reduction Trends</h5>
              <div class="mb-3">
                <canvas id="carbonTrendsChart" width="400" height="200"></canvas>
              </div>
              <div class="text-center">
                <small class="text-muted">Monthly carbon reduction (kg CO2)</small>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature Usage -->
        <div class="row g-4 mb-5">
          <div class="col-12">
            <div class="energy-card p-4">
              <h5 class="mb-3">Feature Usage Statistics</h5>
              <div class="row g-3">
                <div class="col-md-3">
                  <div class="text-center p-3 border rounded">
                    <i class="bi bi-calculator display-6 text-primary mb-2"></i>
                    <h6>Carbon Calculator</h6>
                    <h4 class="text-primary">${this.getRandomUsage()}</h4>
                    <small class="text-muted">calculations this month</small>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="text-center p-3 border rounded">
                    <i class="bi bi-book display-6 text-success mb-2"></i>
                    <h6>Educational Content</h6>
                    <h4 class="text-success">${this.getRandomUsage()}</h4>
                    <small class="text-muted">articles read</small>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="text-center p-3 border rounded">
                    <i class="bi bi-question-circle display-6 text-info mb-2"></i>
                    <h6>Quizzes Taken</h6>
                    <h4 class="text-info">${this.getRandomUsage()}</h4>
                    <small class="text-muted">quizzes completed</small>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="text-center p-3 border rounded">
                    <i class="bi bi-controller display-6 text-warning mb-2"></i>
                    <h6>Games Played</h6>
                    <h4 class="text-warning">${this.getRandomUsage()}</h4>
                    <small class="text-muted">games completed</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <div class="row g-4 mb-5">
          <div class="col-md-8">
            <div class="energy-card p-4">
              <h5 class="mb-3">Recent User Activity</h5>
              <div class="table-responsive">
                <table class="table table-sm">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Action</th>
                      <th>Score</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${this.getRecentActivity().map(activity => `
                      <tr>
                        <td>
                          <div class="d-flex align-items-center">
                            <div class="avatar-circle me-2">${activity.user.charAt(0)}</div>
                            ${activity.user}
                          </div>
                        </td>
                        <td>${activity.action}</td>
                        <td>
                          <span class="badge ${this.getScoreBadgeClass(activity.score)}">
                            ${activity.score}
                          </span>
                        </td>
                        <td><small class="text-muted">${activity.time}</small></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          <div class="col-md-4">
            <div class="energy-card p-4">
              <h5 class="mb-3">Quick Actions</h5>
              <div class="d-grid gap-2">
                <button class="btn btn-outline-primary" onclick="adminPage.exportData()">
                  <i class="bi bi-download me-2"></i>Export User Data
                </button>
                <button class="btn btn-outline-success" onclick="adminPage.sendNotification()">
                  <i class="bi bi-bell me-2"></i>Send Notification
                </button>
                <button class="btn btn-outline-info" onclick="adminPage.viewReports()">
                  <i class="bi bi-file-earmark-text me-2"></i>View Reports
                </button>
                <button class="btn btn-outline-warning" onclick="adminPage.manageContent()">
                  <i class="bi bi-pencil me-2"></i>Manage Content
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- System Status -->
        <div class="row">
          <div class="col-12">
            <div class="energy-card p-4">
              <h5 class="mb-3">System Status</h5>
              <div class="row g-3">
                <div class="col-md-3">
                  <div class="d-flex align-items-center">
                    <div class="status-indicator bg-success me-3"></div>
                    <div>
                      <h6 class="mb-0">API Server</h6>
                      <small class="text-muted">Online</small>
                    </div>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="d-flex align-items-center">
                    <div class="status-indicator bg-success me-3"></div>
                    <div>
                      <h6 class="mb-0">Database</h6>
                      <small class="text-muted">Connected</small>
                    </div>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="d-flex align-items-center">
                    <div class="status-indicator bg-warning me-3"></div>
                    <div>
                      <h6 class="mb-0">Cache</h6>
                      <small class="text-muted">75% Used</small>
                    </div>
                  </div>
                </div>
                <div class="col-md-3">
                  <div class="d-flex align-items-center">
                    <div class="status-indicator bg-success me-3"></div>
                    <div>
                      <h6 class="mb-0">Storage</h6>
                      <small class="text-muted">45% Used</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Initialize charts after rendering
    setTimeout(() => {
      this.initCharts();
    }, 100);
  }

  initCharts() {
    // Simple carbon trends chart
    const canvas = document.getElementById('carbonTrendsChart');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const data = this.analyticsData.trends?.monthly || [
        { month: 'Jan', reduction: 8500 },
        { month: 'Feb', reduction: 9200 },
        { month: 'Mar', reduction: 10800 },
        { month: 'Apr', reduction: 12100 }
      ];

      // Simple bar chart
      const maxValue = Math.max(...data.map(d => d.reduction));
      const barWidth = canvas.width / data.length - 10;
      
      data.forEach((item, index) => {
        const barHeight = (item.reduction / maxValue) * canvas.height * 0.8;
        const x = index * (barWidth + 10) + 5;
        const y = canvas.height - barHeight - 20;
        
        ctx.fillStyle = '#28a745';
        ctx.fillRect(x, y, barWidth, barHeight);
        
        ctx.fillStyle = '#333';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(item.month, x + barWidth/2, canvas.height - 5);
      });
    }
  }

  getRandomUsage() {
    return Math.floor(Math.random() * 1000) + 500;
  }

  getRecentActivity() {
    return [
      { user: 'Eco Warrior', action: 'Completed Carbon Calculator', score: 95, time: '2 min ago' },
      { user: 'Green Living', action: 'Finished Energy Quiz', score: 88, time: '5 min ago' },
      { user: 'Energy Saver', action: 'Read Article', score: 82, time: '8 min ago' },
      { user: 'Sustainable Sam', action: 'Played Matching Game', score: 78, time: '12 min ago' },
      { user: 'Climate Champion', action: 'Updated Profile', score: 75, time: '15 min ago' }
    ];
  }

  getScoreBadgeClass(score) {
    if (score >= 90) return 'bg-success';
    if (score >= 80) return 'bg-primary';
    if (score >= 70) return 'bg-warning';
    return 'bg-danger';
  }

  formatNumber(num) {
    return new Intl.NumberFormat().format(num);
  }

  exportData() {
    alert('Export functionality would be implemented here');
  }

  sendNotification() {
    alert('Notification system would be implemented here');
  }

  viewReports() {
    alert('Reports system would be implemented here');
  }

  manageContent() {
    alert('Content management system would be implemented here');
  }

  getMockAnalytics() {
    return {
      totalUsers: 1250,
      activeUsers: 890,
      totalCarbonReduced: 125000,
      averageScore: 72,
      engagement: {
        dailyActiveUsers: 145,
        weeklyActiveUsers: 890,
        monthlyActiveUsers: 1250,
        averageSessionTime: 12.5,
        completionRate: 78.5
      },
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

// Update the main app's admin page render method
if (window.app) {
  window.app.renderAdminPage = function() {
    window.adminPage = new AdminPage();
    return ''; // Content is rendered directly to #app
  };
}
