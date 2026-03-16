// Job Role Prediction Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    setupEventListeners();
    loadJobDistribution();
});

// Initialize dashboard
function initializeDashboard() {
    // Load model information
    fetch('/get_model_info')
        .then(response => response.json())
        .then(data => {
            updateModelInfo(data);
            populateDropdowns(data);
        })
        .catch(error => {
            console.error('Error loading model info:', error);
            // Use default values if API fails
            const defaultData = {
                accuracy: 92.5,
                degrees: ['B.Tech', 'B.Sc', 'B.Com', 'M.Tech', 'MBA', 'MCA'],
                specializations: ['Computer Science', 'Mechanical', 'Commerce', 'AI & ML', 'Finance', 'Data Science', 'Electronics', 'Civil']
            };
            updateModelInfo(defaultData);
            populateDropdowns(defaultData);
        });
}

// Update model information in UI
function updateModelInfo(data) {
    const accuracyElement = document.getElementById('accuracy');
    if (accuracyElement && data.accuracy) {
        accuracyElement.textContent = `${data.accuracy}%`;
    }
}

// Populate dropdown options
function populateDropdowns(data) {
    const degreeSelect = document.getElementById('degree');
    const specializationSelect = document.getElementById('specialization');
    
    // Clear existing options except the first one
    while (degreeSelect.children.length > 1) {
        degreeSelect.removeChild(degreeSelect.lastChild);
    }
    
    while (specializationSelect.children.length > 1) {
        specializationSelect.removeChild(specializationSelect.lastChild);
    }
    
    // Add degree options
    if (data.degrees) {
        data.degrees.forEach(degree => {
            const option = document.createElement('option');
            option.value = degree;
            option.textContent = degree;
            degreeSelect.appendChild(option);
        });
    }
    
    // Add specialization options
    if (data.specializations) {
        data.specializations.forEach(specialization => {
            const option = document.createElement('option');
            option.value = specialization;
            option.textContent = specialization;
            specializationSelect.appendChild(option);
        });
    }
}

// Setup event listeners
function setupEventListeners() {
    const predictionForm = document.getElementById('predictionForm');
    const predictBtn = document.getElementById('predictBtn');
    
    if (predictionForm) {
        predictionForm.addEventListener('submit', handlePrediction);
    }
    
    // Add input validation
    const experienceInput = document.getElementById('experience');
    if (experienceInput) {
        experienceInput.addEventListener('input', validateExperience);
    }
}

// Validate experience input
function validateExperience(e) {
    const value = parseFloat(e.target.value);
    const min = parseFloat(e.target.min);
    const max = parseFloat(e.target.max);
    
    if (value < min) {
        e.target.value = min;
    } else if (value > max) {
        e.target.value = max;
    }
}

// Handle prediction form submission
async function handlePrediction(e) {
    e.preventDefault();
    
    const predictBtn = document.getElementById('predictBtn');
    const btnText = predictBtn.querySelector('.btn-text');
    const btnLoader = predictBtn.querySelector('.btn-loader');
    
    // Get form values
    const degree = document.getElementById('degree').value;
    const specialization = document.getElementById('specialization').value;
    const experience = document.getElementById('experience').value;
    
    // Validate inputs
    if (!degree || !specialization || !experience) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Show loading state
    predictBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    
    try {
        // Send prediction request
        const response = await fetch('/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                degree: degree,
                specialization: specialization,
                experience: experience
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showPredictionResult(data.predicted_job);
            showNotification('Prediction successful!', 'success');
        } else {
            showNotification(`Prediction failed: ${data.error}`, 'error');
        }
    } catch (error) {
        console.error('Prediction error:', error);
        showNotification('Network error. Please try again.', 'error');
    } finally {
        // Reset button state
        predictBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Show prediction result
function showPredictionResult(predictedJob) {
    const resultDiv = document.getElementById('predictionResult');
    const predictedJobElement = document.getElementById('predictedJob');
    
    if (predictedJobElement) {
        predictedJobElement.textContent = predictedJob;
    }
    
    if (resultDiv) {
        resultDiv.style.display = 'flex';
        
        // Scroll to result
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Add animation
        resultDiv.style.animation = 'none';
        setTimeout(() => {
            resultDiv.style.animation = 'slideInUp 0.5s ease';
        }, 10);
    }
}

// Load job distribution chart
async function loadJobDistribution() {
    try {
        const response = await fetch('/get_distribution');
        const data = await response.json();
        
        if (data) {
            createJobDistributionChart(data);
        }
    } catch (error) {
        console.error('Error loading distribution data:', error);
        // Use sample data if API fails
        const sampleData = {
            'Data Scientist': 25,
            'Data Analyst': 20,
            'AI Engineer': 15,
            'Software Developer': 30,
            'Accountant': 18,
            'Business Analyst': 22,
            'Mechanical Engineer': 12,
            'Civil Engineer': 10
        };
        createJobDistributionChart(sampleData);
    }
}

// Create job distribution chart
function createJobDistributionChart(data) {
    const ctx = document.getElementById('jobDistributionChart');
    if (!ctx) return;
    
    const labels = Object.keys(data);
    const values = Object.values(data);
    
    // Create gradient colors
    const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(231, 76, 60, 0.8)');
    gradient.addColorStop(1, 'rgba(231, 76, 60, 0.3)');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Number of Professionals',
                data: values,
                backgroundColor: gradient,
                borderColor: 'rgba(231, 76, 60, 1)',
                borderWidth: 2,
                borderRadius: 8,
                hoverBackgroundColor: 'rgba(231, 76, 60, 0.9)',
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
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#6c757d',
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
                        color: '#6c757d',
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

// Show notification (optional enhancement)
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 20px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '1000',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px',
        wordWrap: 'break-word'
    });
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.backgroundColor = '#28a745';
            break;
        case 'error':
            notification.style.backgroundColor = '#dc3545';
            break;
        default:
            notification.style.backgroundColor = '#17a2b8';
    }
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add form field focus effects
document.querySelectorAll('.form-control').forEach(field => {
    field.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    field.addEventListener('blur', function() {
        if (!this.value) {
            this.parentElement.classList.remove('focused');
        }
    });
});
