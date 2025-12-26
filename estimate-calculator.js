// Estimate Calculator JavaScript - Clean Version

let currentStep = 1;
const totalSteps = 3;

// Initialize calculator
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Estimate Calculator Initializing...');
    
    // Show step 1
    showStep(1);
    
    // Setup material cards
    setupMaterialCards();
    
    // Update progress indicator
    updateProgressIndicator();
    
    console.log('✅ Calculator initialized successfully');
});

// Show specific step
function showStep(step) {
    if (step < 1 || step > totalSteps) return;
    
    // Hide all steps
    document.querySelectorAll('.calculator-step').forEach(stepEl => {
        stepEl.classList.remove('active');
        stepEl.style.display = 'none';
        stepEl.style.visibility = 'hidden';
        stepEl.style.opacity = '0';
    });
    
    // Show target step
    const targetStep = document.querySelector(`.calculator-step[data-step="${step}"]`);
    if (targetStep) {
        targetStep.style.display = 'block';
        targetStep.style.visibility = 'visible';
        targetStep.style.opacity = '1';
        targetStep.classList.add('active');
        currentStep = step;
        
        // If Step 3, ensure form is visible
        if (step === 3) {
            setTimeout(() => {
                ensureFormVisible();
            }, 100);
        }
        
        // Scroll to calculator
        setTimeout(() => {
            const calculatorWrapper = document.querySelector('.calculator-wrapper');
            if (calculatorWrapper) {
                calculatorWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }
    
    updateProgressIndicator();
}

// Ensure form is visible in Step 3
function ensureFormVisible() {
    const formWrapper = document.querySelector('.contact-form-wrapper-simple');
    const form = document.querySelector('.contact-form-simple');
    const formGroups = document.querySelectorAll('.calculator-step[data-step="3"] .form-group');
    const inputs = document.querySelectorAll('.calculator-step[data-step="3"] .form-input');
    const labels = document.querySelectorAll('.calculator-step[data-step="3"] label');
    const buttons = document.querySelectorAll('.calculator-step[data-step="3"] button');
    
    if (formWrapper) {
        formWrapper.style.display = 'block';
        formWrapper.style.visibility = 'visible';
        formWrapper.style.opacity = '1';
    }
    
    if (form) {
        form.style.display = 'flex';
        form.style.visibility = 'visible';
        form.style.opacity = '1';
    }
    
    formGroups.forEach(group => {
        group.style.display = 'block';
        group.style.visibility = 'visible';
        group.style.opacity = '1';
    });
    
    inputs.forEach(input => {
        input.style.display = 'block';
        input.style.visibility = 'visible';
        input.style.opacity = '1';
    });
    
    labels.forEach(label => {
        label.style.display = 'block';
        label.style.visibility = 'visible';
        label.style.opacity = '1';
    });
    
    buttons.forEach(btn => {
        btn.style.display = 'inline-block';
        btn.style.visibility = 'visible';
        btn.style.opacity = '1';
    });
}

// Next step
function nextStep() {
    if (currentStep >= totalSteps) return;
    
    // Validate current step
    if (currentStep === 1) {
        const city = document.getElementById('city').value;
        const slabArea = document.getElementById('slabArea').value;
        const floors = document.getElementById('floors').value;
        const foundation = document.getElementById('foundation').value;
        
        if (!city || !slabArea || !floors || !foundation) {
            alert('Please fill in all required fields');
            return;
        }
    }
    
    if (currentStep === 2) {
        const mandatoryMaterials = ['cement', 'steel', 'bricks'];
        const allSelected = mandatoryMaterials.every(material => {
            const checkbox = document.getElementById(material);
            return checkbox && checkbox.checked;
        });
        
        if (!allSelected) {
            alert('Please ensure all mandatory materials (Cement, Steel, Bricks) are selected');
            return;
        }
    }
    
    showStep(currentStep + 1);
}

// Previous step
function prevStep() {
    if (currentStep <= 1) return;
    showStep(currentStep - 1);
}

// Update progress indicator
function updateProgressIndicator() {
    const progressSteps = document.querySelectorAll('.progress-step');
    progressSteps.forEach((step, index) => {
        const stepNum = index + 1;
        if (stepNum <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Setup material cards
function setupMaterialCards() {
    const materialCards = document.querySelectorAll('.material-card');
    
    materialCards.forEach(card => {
        const checkbox = card.querySelector('input[type="checkbox"]');
        const material = card.getAttribute('data-material');
        
        if (checkbox) {
            checkbox.addEventListener('change', () => {
                updateMaterialCard(card, checkbox.checked);
            });
        }
    });
}

// Update material card appearance
function updateMaterialCard(card, isChecked) {
    if (isChecked) {
        card.classList.add('selected');
        card.style.borderColor = '#D4774C';
    } else {
        card.classList.remove('selected');
        card.style.borderColor = '#e0e0e0';
    }
}

// Brand Modal Functions
function openBrandModal(material) {
    console.log('🔍 Opening brand modal for:', material);
    
    // Wait for brandData to load if not ready
    if (!window.brandData) {
        console.log('⏳ Brand data not loaded, waiting...');
        setTimeout(() => {
            openBrandModal(material);
        }, 200);
        return;
    }
    
    const brandData = window.brandData;
    if (!brandData || !brandData[material]) {
        console.error('❌ Brand data not found for:', material);
        alert('Brand data not available for ' + material);
        return;
    }
    
    const materialData = brandData[material];
    const modal = document.getElementById('brandModal');
    const modalTitle = document.getElementById('brandModalTitle');
    const modalBody = document.getElementById('brandModalBody');
    
    if (!modal) {
        console.error('❌ Modal element not found!');
        alert('Modal not found. Please refresh the page.');
        return;
    }
    
    if (!modalTitle || !modalBody) {
        console.error('❌ Modal title or body not found');
        return;
    }
    
    console.log('✅ Modal elements found');
    
    // Set title
    modalTitle.textContent = materialData.title || `Choose ${material.charAt(0).toUpperCase() + material.slice(1)} Brand`;
    
    // Clear previous content
    modalBody.innerHTML = '';
    
    // FIXED: Use correct CSS class name
    const brandsGrid = document.createElement('div');
    brandsGrid.className = 'brand-modal-grid'; // Changed from 'brands-grid'
    brandsGrid.style.cssText = 'display: grid !important; visibility: visible !important; opacity: 1 !important;';
    
    // Get currently selected brand
    const currentSelection = window.selectedBrands && window.selectedBrands[material];
    
    console.log('📦 Creating', materialData.brands.length, 'brand cards');
    
    // Create brand cards
    materialData.brands.forEach(brand => {
        const brandCard = document.createElement('div');
        brandCard.className = 'brand-modal-card'; // Changed from 'brand-card'
        brandCard.style.cssText = 'display: flex !important; flex-direction: column !important; align-items: center !important; gap: 1rem !important; padding: 1.5rem !important; border: 3px solid #e0e0e0 !important; border-radius: 15px !important; cursor: pointer !important; background: #f9f9f9 !important; text-align: center !important; visibility: visible !important; opacity: 1 !important; transition: all 0.3s ease !important;';
        
        // Highlight if selected
        if (currentSelection && currentSelection.value === brand.value) {
            brandCard.classList.add('selected');
            brandCard.style.borderColor = '#D4774C';
            brandCard.style.background = '#fff5f0';
        }
        
        brandCard.onclick = () => {
            selectBrand(material, brand.value, brand.label);
            closeBrandModal();
        };
        
        // Hover effects
        brandCard.onmouseenter = function() {
            if (!this.classList.contains('selected')) {
                this.style.borderColor = '#D4774C';
                this.style.background = '#fff5f0';
                this.style.transform = 'translateY(-5px)';
            }
        };
        brandCard.onmouseleave = function() {
            if (!this.classList.contains('selected')) {
                this.style.borderColor = '#e0e0e0';
                this.style.background = '#f9f9f9';
                this.style.transform = 'translateY(0)';
            }
        };
        
        const img = document.createElement('img');
        img.src = brand.image;
        img.alt = brand.label;
        img.style.cssText = 'width: 120px !important; height: 80px !important; object-fit: contain !important; background: #ffffff !important; padding: 0.5rem !important; border-radius: 8px !important; display: block !important; visibility: visible !important;';
        img.onerror = function() {
            this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23f0f0f0" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" font-size="40"%3E🏗️%3C/text%3E%3C/svg%3E';
        };
        
        const label = document.createElement('span');
        label.className = 'brand-label';
        label.textContent = brand.label;
        label.style.cssText = 'font-size: 0.9rem !important; font-weight: 600 !important; color: #333 !important; display: block !important; visibility: visible !important;';
        
        brandCard.appendChild(img);
        brandCard.appendChild(label);
        brandsGrid.appendChild(brandCard);
    });
    
    modalBody.appendChild(brandsGrid);
    
    // FIXED: Show modal with all necessary properties
    modal.style.cssText = 'display: flex !important; position: fixed !important; top: 0 !important; left: 0 !important; width: 100% !important; height: 100% !important; z-index: 10000 !important; align-items: center !important; justify-content: center !important; opacity: 1 !important; visibility: visible !important;';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Force modal content visibility
    const modalContent = modal.querySelector('.brand-modal-content');
    if (modalContent) {
        modalContent.style.cssText = 'position: relative !important; background: #ffffff !important; border-radius: 20px !important; max-width: 800px !important; width: 90% !important; max-height: 90vh !important; overflow: hidden !important; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3) !important; z-index: 10001 !important; display: block !important; visibility: visible !important; opacity: 1 !important;';
    }
    
    // Force modal body visibility
    modalBody.style.cssText = 'padding: 2rem !important; max-height: calc(90vh - 100px) !important; overflow-y: auto !important; display: block !important; visibility: visible !important; opacity: 1 !important;';
    
    console.log('✅ Modal displayed');
    console.log('Modal computed display:', window.getComputedStyle(modal).display);
    console.log('Modal computed opacity:', window.getComputedStyle(modal).opacity);
    console.log('Modal computed visibility:', window.getComputedStyle(modal).visibility);
    console.log('Brand cards created:', brandsGrid.children.length);
}

function closeBrandModal() {
    const modal = document.getElementById('brandModal');
    if (modal) {
        modal.style.cssText = 'display: none !important; opacity: 0 !important; visibility: hidden !important;';
        modal.classList.remove('active');
        document.body.style.overflow = '';
        console.log('Modal closed');
    }
}

function selectBrand(material, value, label) {
    console.log('✅ Brand selected:', material, value, label);
    
    const selectedTextEl = document.getElementById(`${material}-selected-text`);
    if (selectedTextEl) {
        selectedTextEl.textContent = label;
        selectedTextEl.style.color = '#D4774C';
        selectedTextEl.style.fontWeight = '600';
    }
    
    // Update button styling
    const brandBtn = document.querySelector(`[onclick*="openBrandModal('${material}')"]`);
    if (brandBtn) {
        brandBtn.style.borderColor = '#D4774C';
        brandBtn.style.background = '#fff5f0';
    }
    
    // Store selection
    if (!window.selectedBrands) {
        window.selectedBrands = {};
    }
    window.selectedBrands[material] = { value, label };
    
    console.log('Selected brands:', window.selectedBrands);
    
    closeBrandModal();
}

// Close modal on overlay click
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('brandModal');
    if (modal) {
        const overlay = modal.querySelector('.brand-modal-overlay');
        if (overlay) {
            overlay.addEventListener('click', closeBrandModal);
        }
    }
});

// Handle contact form submission
async function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('contact-name').value.trim();
    const mobile = document.getElementById('contact-mobile').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    
    if (!name || !mobile) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Basic phone number format validation
    if (!/^\d{10}$/.test(mobile)) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    // Generate a simple ID for tracking
    const submissionId = 'sub_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    // Collect form data
    const formData = {
        // Basic info
        city: document.getElementById('city').value,
        slabArea: document.getElementById('slabArea').value,
        floors: document.getElementById('floors').value,
        foundation: document.getElementById('foundation').value,
        
        // Contact info
        name: name,
        mobile: mobile,
        email: email || '',
        submissionId: submissionId,
        
        // Selected materials
        materials: collectSelectedMaterials(),
        
        // Timestamp
        timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        createdAt: new Date().toISOString()
    };
    
    // Save to Firestore
    try {
        await submitEstimateRequest(formData);
        
        // Show success message
        alert('Thank you! Your estimate request has been submitted. Our team will contact you within 24 hours.');
        
        // Reset form
        event.target.reset();
        showStep(1);
        
    } catch (error) {
        console.error('Error saving estimate request:', error);
        alert('Error submitting your request. Please try again or contact us directly.');
    }
}

// Collect selected materials
function collectSelectedMaterials() {
    const materials = {};
    const materialCards = document.querySelectorAll('.material-card');
    
    materialCards.forEach(card => {
        const checkbox = card.querySelector('input[type="checkbox"]');
        const material = card.getAttribute('data-material');
        
        if (checkbox && checkbox.checked) {
            const selectedBrand = window.selectedBrands && window.selectedBrands[material];
            materials[material] = {
                selected: true,
                brand: selectedBrand ? selectedBrand.value : '',
                brandLabel: selectedBrand ? selectedBrand.label : ''
            };
        }
    });
    
    return materials;
}

// Submit estimate request to Firestore
async function submitEstimateRequest(formData) {
    if (!window.firebaseFirestore) {
        console.error('Firestore not initialized');
        throw new Error('Database not available');
    }
    
    try {
        const docRef = await window.firebaseFirestore.collection('estimate_requests').add(formData);
        console.log('Estimate request saved with ID:', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('Error saving estimate request:', error);
        throw error;
    }
}

// Make functions globally available
window.nextStep = nextStep;
window.prevStep = prevStep;
window.openBrandModal = openBrandModal;
window.closeBrandModal = closeBrandModal;
window.selectBrand = selectBrand;
window.handleContactSubmit = handleContactSubmit;
