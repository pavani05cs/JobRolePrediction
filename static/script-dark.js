// Dark Theme Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    loadJobDistribution();
});

// Initialize dashboard
function initializeDashboard() {
    // Check if user is logged in (for demo purposes, we'll assume they are)
    const user = {
        name: 'R Pavani',
        email: 'pavaniravulapalli2006@gmail.com'
    };
    updateUserDisplay(user);
}

// Update user display
function updateUserDisplay(user) {
    const userNameElement = document.querySelector('.user-name');
    const userEmailElement = document.querySelector('.user-email');
    
    if (userNameElement) userNameElement.textContent = user.name || 'R Pavani';
    if (userEmailElement) userEmailElement.textContent = user.email || 'pavaniravulapalli2006@gmail.com';
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    const navLinks = document.querySelectorAll('.navigation a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            
            // Add active class to clicked link
            this.parentElement.classList.add('active');
            
            // Handle navigation
            const href = this.getAttribute('href');
            handleNavigation(href);
        });
    });
    
    // Prediction form
    const predictionForm = document.getElementById('predictionForm');
    if (predictionForm) {
        predictionForm.addEventListener('submit', handlePrediction);
    }
}

// Handle navigation
function handleNavigation(href) {
    switch(href) {
        case '#home':
            showWelcomeContent();
            break;
        case '#profile':
            showProfileContent();
            break;
        case '#dashboard':
            showDashboardContent();
            break;
        case '#predictions':
            showPredictionsContent();
            break;
        case '#insights':
            showInsightsContent();
            break;
    }
}

function showWelcomeContent() {
    const content = document.querySelector('.content');
    content.innerHTML = `
        <h1 class="welcome-title">Welcome to the Job Role Prediction</h1>
        <p class="welcome-description">
            Predict the most suitable job role based on your education details and academic performance. 
            Your predictions are stored in your dashboard history.
        </p>
        <div class="prediction-section">
            <h2>Predict Your Job Role</h2>
            <form id="predictionForm" class="prediction-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="degree">Degree</label>
                        <select id="degree" required>
                            <option value="">Select Degree</option>
                            <option value="B.Tech">B.Tech</option>
                            <option value="B.Sc">B.Sc</option>
                            <option value="B.Com">B.Com</option>
                            <option value="M.Tech">M.Tech</option>
                            <option value="MBA">MBA</option>
                            <option value="MCA">MCA</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="specialization">Specialization</label>
                        <select id="specialization" required>
                            <option value="">Select Specialization</option>
                            <option value="Computer Science">Computer Science</option>
                            <option value="Mechanical">Mechanical</option>
                            <option value="Commerce">Commerce</option>
                            <option value="AI & ML">AI & ML</option>
                            <option value="Finance">Finance</option>
                            <option value="Data Science">Data Science</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Civil">Civil</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="experience">Years of Experience</label>
                    <input type="number" id="experience" step="0.1" min="0" max="50" value="2.0" required>
                </div>
                
                <button type="submit" class="predict-btn">Predict Job Role</button>
            </form>
            
            <div id="predictionResult" class="prediction-result" style="display: none;">
                <div class="result-content">
                    <h3>Predicted Job Role</h3>
                    <p id="predictedJob">-</p>
                </div>
            </div>
        </div>

        <div class="chart-section">
            <h2>Job Role Distribution</h2>
            <div class="chart-container">
                <canvas id="jobDistributionChart"></canvas>
            </div>
        </div>
    `;
    
    // Re-setup event listeners for new content
    setupEventListeners();
    loadJobDistribution();
}

function showProfileContent() {
    const content = document.querySelector('.content');
    content.innerHTML = `
        <h1 class="welcome-title">Profile</h1>
        <p class="welcome-description">Manage your account settings and preferences.</p>
        <div class="prediction-section">
            <h2>User Information</h2>
            <div class="user-profile">
                <div class="profile-item">
                    <label>Name:</label>
                    <span>R Pavani</span>
                </div>
                <div class="profile-item">
                    <label>Email:</label>
                    <span>pavaniravulapalli2006@gmail.com</span>
                </div>
                <div class="profile-item">
                    <label>Member Since:</label>
                    <span>March 2024</span>
                </div>
            </div>
        </div>
    `;
}

function showDashboardContent() {
    const content = document.querySelector('.content');
    content.innerHTML = `
        <h1 class="welcome-title">Dashboard</h1>
        <p class="welcome-description">View your prediction history and analytics.</p>
        <div class="prediction-section">
            <h2>Recent Predictions</h2>
            <div class="prediction-history">
                <div class="history-item">
                    <span class="job-role">Data Scientist</span>
                    <span class="date">2024-03-15</span>
                </div>
                <div class="history-item">
                    <span class="job-role">Software Developer</span>
                    <span class="date">2024-03-14</span>
                </div>
                <div class="history-item">
                    <span class="job-role">AI Engineer</span>
                    <span class="date">2024-03-13</span>
                </div>
            </div>
        </div>
    `;
}

function showPredictionsContent() {
    showWelcomeContent();
}

function showInsightsContent() {
    const content = document.querySelector('.content');
    content.innerHTML = `
        <h1 class="welcome-title">Insights</h1>
        <p class="welcome-description">View analytics and insights about job predictions.</p>
        <div class="prediction-section">
            <h2>Analytics Overview</h2>
            <div class="analytics-grid">
                <div class="analytics-item">
                    <h3>Total Predictions</h3>
                    <p>127</p>
                </div>
                <div class="analytics-item">
                    <h3>Accuracy Rate</h3>
                    <p>94.5%</p>
                </div>
                <div class="analytics-item">
                    <h3>Popular Role</h3>
                    <p>Data Scientist</p>
                </div>
            </div>
        </div>
    `;
}

// Handle prediction form submission
async function handlePrediction(e) {
    if (e) e.preventDefault();
    
    const degree = document.getElementById('degree').value;
    const specialization = document.getElementById('specialization').value;
    const experience = document.getElementById('experience').value;
    
    if (!degree || !specialization || !experience) {
        alert('Please fill in all fields');
        return;
    }
    
    const predictBtn = document.querySelector('.predict-btn');
    const originalText = predictBtn.textContent;
    
    // Show loading state
    predictBtn.textContent = 'Predicting...';
    predictBtn.disabled = true;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock prediction based on inputs
        const predictedJob = getMockPrediction(degree, specialization, experience);
        
        // Show result
        showPredictionResult(predictedJob);
        
    } catch (error) {
        console.error('Prediction error:', error);
        alert('Prediction failed. Please try again.');
    } finally {
        // Reset button
        predictBtn.textContent = originalText;
        predictBtn.disabled = false;
    }
}

// Mock prediction function
function getMockPrediction(degree, specialization, experience) {
    // Simple logic for demonstration
    if (specialization.includes('Computer') || specialization.includes('AI')) {
        if (experience > 3) return 'Senior Data Scientist';
        return 'Data Scientist';
    }
    if (specialization.includes('Mechanical')) {
        return 'Mechanical Engineer';
    }
    if (specialization.includes('Commerce') || specialization.includes('Finance')) {
        return 'Financial Analyst';
    }
    return 'Software Developer';
}

// Show prediction result
function showPredictionResult(predictedJob) {
    const resultDiv = document.getElementById('predictionResult');
    const predictedJobElement = document.getElementById('predictedJob');
    
    if (predictedJobElement) {
        predictedJobElement.textContent = predictedJob;
    }
    
    if (resultDiv) {
        resultDiv.style.display = 'block';
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Load job distribution chart
function loadJobDistribution() {
    const ctx = document.getElementById('jobDistributionChart');
    if (!ctx) return;
    
    // Sample data
    const data = {
        'Data Scientist': 25,
        'Data Analyst': 20,
        'AI Engineer': 15,
        'Software Developer': 30,
        'Accountant': 18,
        'Business Analyst': 22,
        'Mechanical Engineer': 12,
        'Civil Engineer': 10
    };
    
    const labels = Object.keys(data);
    const values = Object.values(data);
    
    // Create gradient colors
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(74, 158, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(74, 158, 255, 0.3)');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Number of Professionals',
                data: values,
                backgroundColor: gradient,
                borderColor: 'rgba(74, 158, 255, 1)',
                borderWidth: 2,
                borderRadius: 8,
                hoverBackgroundColor: 'rgba(74, 158, 255, 0.9)',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    borderRadius: 8,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return `Count: ${context.parsed.y}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#b0c4de',
                        font: {
                            size: 12
                        },
                        padding: 8
                    }
                },
                x: {
                    grid: {
                        display: false,
                        drawBorder: false
                    },
                    ticks: {
                        color: '#b0c4de',
                        font: {
                            size: 11
                        },
                        maxRotation: 45,
                        minRotation: 0
                    }
                }
            },
            animation: {
                duration: 1000,
                easing: 'easeInOutQuart'
            }
        }
    });
}

// Header actions
function showDeploy() {
    alert('Deploy functionality would be implemented here');
}

function showMenu() {
    alert('Menu options would be shown here');
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear session (in real app)
        localStorage.clear();
        // Redirect to login
        window.location.href = '#login';
    }
}

// Add smooth transitions
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects
    const navItems = document.querySelectorAll('.navigation li');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(2px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});
