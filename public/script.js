document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const dropZone = document.getElementById('dropZone');
    const imageUpload = document.getElementById('imageUpload');
    const preview = document.getElementById('preview');
    const previewImg = document.getElementById('previewImg');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const newImageBtn = document.getElementById('newImageBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const results = document.getElementById('results');
    const predictionResults = document.getElementById('predictionResults');
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Scroll reveal animations
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const revealTop = el.getBoundingClientRect().top;
            const revealPoint = 150;
            
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    });
    
    // Initialize scroll reveal
    const elementsToReveal = document.querySelectorAll('.feature-card, .step-card, .tip-card');
    elementsToReveal.forEach(el => {
        el.classList.add('reveal');
    });
    
    // Add typing effect to hero text
    const heroText = "Protect Your Crops with AI Technology";
    const heroHeading = document.querySelector('.hero-content h1');
    if (heroHeading) {
        heroHeading.innerHTML = '';
        let i = 0;
        const typeWriter = () => {
            if (i < heroText.length) {
                heroHeading.innerHTML += heroText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        setTimeout(typeWriter, 500);
    }
    
    // Enhanced drag and drop events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    // Add highlight on drag enter
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });
    
    function highlight(e) {
        dropZone.classList.add('dragover');
        dropZone.style.transform = 'scale(1.02)';
    }
    
    function unhighlight(e) {
        dropZone.classList.remove('dragover');
        dropZone.style.transform = 'scale(1)';
    }
    
    // Handle dropped files
    dropZone.addEventListener('drop', handleDrop, false);
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }
    
    // Handle file selection via button
    dropZone.addEventListener('click', () => {
        imageUpload.click();
        // Add click animation
        dropZone.style.transform = 'scale(0.95)';
        setTimeout(() => {
            dropZone.style.transform = 'scale(1)';
        }, 200);
    });
    
    imageUpload.addEventListener('change', function() {
        handleFiles(this.files);
    });
    
    // File handling function
    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                // Check file size (max 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    showNotification('File size should be less than 5MB', 'error');
                    return;
                }
                showPreview(file);
            } else {
                showNotification('Please upload an image file (JPEG, PNG, etc.)', 'error');
            }
        }
    }
    
    // Enhanced preview function
    function showPreview(file) {
        const reader = new FileReader();
        reader.onloadstart = function() {
            dropZone.innerHTML = `
                <div class="loading">
                    <div></div>
                    <div></div>
                </div>
                <p>Loading image...</p>
            `;
        };
        
        reader.onload = function(e) {
            // Create a beautiful loading animation for preview
            previewImg.src = '';
            preview.classList.remove('d-none');
            preview.style.opacity = '0';
            
            setTimeout(() => {
                previewImg.src = e.target.result;
                preview.style.opacity = '1';
                preview.style.transform = 'translateY(0)';
                dropZone.classList.add('d-none');
                results.classList.add('d-none');
                predictionResults.innerHTML = '';
                
                // Add analyze button pulse animation
                analyzeBtn.classList.add('pulse');
                if (newImageBtn) newImageBtn.classList.remove('d-none');
                
                // Show success notification
                showNotification('Image loaded successfully!', 'success');
            }, 500);
        };
        
        reader.onerror = function() {
            showNotification('Error loading image. Please try again.', 'error');
            resetUploadArea();
        };
        
        reader.readAsDataURL(file);
    }
    
    // Reset upload area
    function resetUploadArea() {
        dropZone.innerHTML = `
            <i class="fas fa-cloud-upload-alt fa-3x mb-3"></i>
            <h4 class="mb-3">Upload Crop Image</h4>
            <p class="text-muted mb-3">Drag and drop your image here or click to browse</p>
            <input type="file" id="imageUpload" accept="image/*" class="form-control d-none">
            <button class="btn btn-primary btn-lg px-4">
                <i class="fas fa-images me-2"></i>Choose Image
            </button>
        `;
        dropZone.classList.remove('d-none');
    }
    
    // Analyze button click handler
    analyzeBtn.addEventListener('click', async function() {
        try {
            // Disable button and show loading
            analyzeBtn.disabled = true;
            analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Analyzing...';
            results.classList.remove('d-none');
            loadingSpinner.classList.remove('d-none');
            predictionResults.innerHTML = '';
            
            // Animate the preview image
            previewImg.style.animation = 'pulse 1s infinite';
            
            // Simulate API call with mock data for demonstration
            // In production, replace this with actual API call
            const mockResponse = {
                predictions: [
                    { class: 'Powdery Mildew', confidence: 0.87 },
                    { class: 'Leaf Rust', confidence: 0.65 },
                    { class: 'Healthy Leaf', confidence: 0.12 }
                ]
            };
            
            // For demo purposes, use setTimeout to simulate network delay
            setTimeout(async () => {
                const data = mockResponse;
                // In production, uncomment below and remove mockResponse
                /*
                const imageData = previewImg.src.split(',')[1];
                const response = await fetch('http://localhost:5000/analyze', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ image: imageData })
                });
                if (!response.ok) throw new Error('Server error');
                const data = await response.json();
                */
                
                // Stop image animation
                previewImg.style.animation = '';
                
                // Display results with animation
                await displayResults(data);
                
                // Enable button
                analyzeBtn.disabled = false;
                analyzeBtn.innerHTML = '<i class="fas fa-search me-2"></i>Analyze Disease';
                
                // Hide loading spinner
                loadingSpinner.classList.add('d-none');
                
                // Scroll to results
                results.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Show success notification
                showNotification('Analysis complete!', 'success');
                
            }, 2000);
            
        } catch (error) {
            console.error('Error:', error);
            
            // Error handling with better UI
            let errorMessage = `
                <div class="error-animation">
                    <i class="fas fa-exclamation-triangle fa-3x text-danger mb-3"></i>
                    <h5>Analysis Failed</h5>
                    <p class="text-muted">${error.message}</p>
                    <button class="btn btn-outline-primary mt-3" onclick="retryAnalysis()">
                        <i class="fas fa-redo me-2"></i>Try Again
                    </button>
                </div>
            `;
            
            predictionResults.innerHTML = errorMessage;
            loadingSpinner.classList.add('d-none');
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = '<i class="fas fa-search me-2"></i>Analyze Disease';
            previewImg.style.animation = '';
            
            showNotification('Analysis failed. Please try again.', 'error');
        }
    });
    
    // Global retry function
    window.retryAnalysis = function() {
        analyzeBtn.click();
    };
    
    // New image button handler
    if (newImageBtn) {
        newImageBtn.addEventListener('click', function() {
            // Add fade out animation
            preview.style.opacity = '0';
            preview.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                // Reset everything
                previewImg.src = '';
                preview.classList.add('d-none');
                dropZone.classList.remove('d-none');
                results.classList.add('d-none');
                predictionResults.innerHTML = '';
                imageUpload.value = '';
                newImageBtn.classList.add('d-none');
                analyzeBtn.classList.remove('pulse');
                
                // Reset dropzone content
                resetUploadArea();
                
                // Remove animation styles
                preview.style.opacity = '';
                preview.style.transform = '';
            }, 300);
        });
    }
    
    // Enhanced prevention steps map
    const localPreventionMap = {
        'powdery mildew': {
            steps: [
                'Remove and dispose of heavily infected leaves immediately.',
                'Improve air circulation by proper plant spacing and pruning.',
                'Apply organic fungicides like neem oil or baking soda solution.',
                'Water plants at the base to keep foliage dry.',
                'Use resistant varieties for future planting.'
            ],
            severity: 'Medium',
            urgency: 'Within 1 week'
        },
        'leaf rust': {
            steps: [
                'Remove infected leaves and destroy away from garden.',
                'Apply copper-based fungicides following label instructions.',
                'Avoid overhead irrigation to reduce moisture on leaves.',
                'Space plants properly for better air circulation.',
                'Clean garden tools to prevent spreading.'
            ],
            severity: 'High',
            urgency: 'Immediate action required'
        },
        'early blight': {
            steps: [
                'Remove affected leaves promptly.',
                'Apply fungicides containing chlorothalonil.',
                'Mulch around plants to prevent soil splashing.',
                'Practice crop rotation for 3-4 years.',
                'Water early in the day so leaves dry quickly.'
            ],
            severity: 'Medium',
            urgency: 'Within 3-4 days'
        },
        'healthy leaf': {
            steps: [
                'Continue regular monitoring weekly.',
                'Maintain proper watering schedule.',
                'Apply balanced fertilizer as needed.',
                'Watch for early signs of pests.',
                'Keep garden area clean and weed-free.'
            ],
            severity: 'None',
            urgency: 'Regular monitoring'
        }
    };
    
    // Enhanced display results function
    async function displayResults(data) {
        if (!data.predictions || data.predictions.length === 0) {
            predictionResults.innerHTML = `
                <div class="text-center p-5">
                    <i class="fas fa-check-circle fa-4x text-success mb-3"></i>
                    <h4 class="text-success">No Diseases Detected!</h4>
                    <p class="text-muted">Your crop appears to be perfectly healthy. Continue with regular care.</p>
                </div>
            `;
            return;
        }
        
        // Sort predictions by confidence
        const sortedPredictions = data.predictions.sort((a, b) => b.confidence - a.confidence);
        const topDisease = sortedPredictions[0];
        const diseaseInfo = localPreventionMap[topDisease.class.toLowerCase()] || 
                           localPreventionMap['healthy leaf'];
        
        // Build results HTML with animations
        let resultsHTML = `
            <div class="mb-4">
                <div class="d-flex align-items-center justify-content-between mb-3">
                    <h4 class="mb-0"><i class="fas fa-diagnoses me-2"></i>Diagnosis Results</h4>
                    <span class="badge bg-${diseaseInfo.severity === 'High' ? 'danger' : 
                                          diseaseInfo.severity === 'Medium' ? 'warning' : 'success'}">
                        ${diseaseInfo.severity} Severity
                    </span>
                </div>
                <p class="text-muted">
                    <i class="fas fa-clock me-1"></i> 
                    Recommended action: ${diseaseInfo.urgency}
                </p>
            </div>
            
            <div class="prediction-list mb-4">
        `;
        
        // Add each prediction with animated bars
        sortedPredictions.forEach((prediction, index) => {
            const confidence = (prediction.confidence * 100).toFixed(1);
            const delay = index * 0.2;
            
            resultsHTML += `
                <div class="prediction-item mb-3 animate__animated animate__fadeInUp" 
                     style="animation-delay: ${delay}s">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <div class="d-flex align-items-center">
                            <span class="prediction-number me-2">${index + 1}</span>
                            <strong>${prediction.class}</strong>
                        </div>
                        <span class="confidence-badge">${confidence}%</span>
                    </div>
                    <div class="confidence-bar">
                        <div class="confidence-level" 
                             data-confidence="${confidence}"
                             style="width: 0%"></div>
                    </div>
                </div>
            `;
        });
        
        resultsHTML += `
            </div>
            <div class="prevention-section mt-4">
                <h5 class="mb-3">
                    <i class="fas fa-shield-alt me-2"></i>
                    Prevention & Treatment Steps
                </h5>
                <div class="prevention-steps">
                    <ol>
                        ${diseaseInfo.steps.map((step, index) => `
                            <li class="animate__animated animate__fadeInRight" 
                                style="animation-delay: ${0.3 + index * 0.1}s">
                                ${step}
                            </li>
                        `).join('')}
                    </ol>
                </div>
            </div>
            
            <div class="additional-actions mt-4">
                <button class="btn btn-outline-primary me-2" onclick="printResults()">
                    <i class="fas fa-print me-2"></i>Print Report
                </button>
                <button class="btn btn-outline-success" onclick="shareResults()">
                    <i class="fas fa-share-alt me-2"></i>Share Results
                </button>
            </div>
        `;
        
        predictionResults.innerHTML = resultsHTML;
        
        // Animate confidence bars after a delay
        setTimeout(() => {
            document.querySelectorAll('.confidence-level').forEach(bar => {
                const confidence = bar.getAttribute('data-confidence');
                bar.style.width = `${confidence}%`;
            });
        }, 500);
    }
    
    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existing = document.querySelector('.custom-notification');
        if (existing) existing.remove();
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = `custom-notification alert alert-${type === 'error' ? 'danger' : type} animate__animated animate__fadeInUp`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2"></i>
            ${message}
        `;
        
        // Style notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            zIndex: '9999',
            minWidth: '300px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.2)',
            borderRadius: '10px',
            padding: '1rem 1.5rem',
            display: 'flex',
            alignItems: 'center'
        });
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.add('animate__fadeOutRight');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Click to dismiss
        notification.addEventListener('click', () => {
            notification.classList.add('animate__fadeOutRight');
            setTimeout(() => notification.remove(), 300);
        });
    }
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .pulse {
            animation: pulse 2s infinite;
        }
        
        .custom-notification {
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .custom-notification:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(0,0,0,0.3) !important;
        }
        
        .confidence-badge {
            background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
            color: white;
            padding: 0.3rem 0.8rem;
            border-radius: 20px;
            font-weight: 600;
            font-size: 0.9rem;
        }
        
        .prediction-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 24px;
            height: 24px;
            background: rgba(46, 125, 50, 0.1);
            color: var(--primary-color);
            border-radius: 50%;
            font-size: 0.8rem;
            font-weight: bold;
        }
        
        .error-animation {
            text-align: center;
            padding: 2rem;
            animation: shake 0.5s;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Add loading animation to page load
    window.addEventListener('load', () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
            showNotification('Welcome to CropGuard! Upload an image to start disease detection.', 'success');
        }, 300);
    });
});

// Global functions for additional actions
function printResults() {
    const printContent = document.getElementById('predictionResults').innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = `
        <div class="container mt-5">
            <h2 class="text-center mb-4">CropGuard Disease Analysis Report</h2>
            <hr>
            ${printContent}
            <hr>
            <p class="text-muted text-center mt-4">
                Generated on ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}
            </p>
        </div>
    `;
    
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
}

function shareResults() {
    if (navigator.share) {
        navigator.share({
            title: 'CropGuard Disease Analysis',
            text: 'Check out my crop disease analysis results!',
            url: window.location.href
        });
    } else {
        alert('Share functionality is not available on this browser. Please copy the URL manually.');
    }
}