// =============================================
//  Portfolio Script
//  Webhook AMAN — via Netlify Function
// =============================================

const projectIds = ['project-1', 'project-2', 'project-3', 'project-4'];
let activeProjectIndex = 0;
let carouselIndices = {
    'project-1': 0,
    'project-2': 0,
    'project-3': 0,
    'project-4': 0
};

function setActiveProject(index) {
    projectIds.forEach((id, i) => {
        const row = document.querySelector(`.gallery-row[data-project-id="${id}"]`);
        if (i === index) {
            row.classList.remove('is-next');
            row.classList.add('is-active');
        } else {
            row.classList.remove('is-active');
            row.classList.add('is-next');
        }
    });
    activeProjectIndex = index;
    syncGalleryHeight();
}

function scrollToNextProject() {
    const nextIndex = (activeProjectIndex + 1) % projectIds.length;
    setActiveProject(nextIndex);
}

function scrollToPreviousProject() {
    const prevIndex = (activeProjectIndex - 1 + projectIds.length) % projectIds.length;
    setActiveProject(prevIndex);
}

function changeSlide(projectId, dir) {
    const row = document.querySelector(`.gallery-row[data-project-id="${projectId}"]`);
    const carousel = row.querySelector('.carousel-wrap');
    const imgs = carousel.querySelectorAll('img:not([style*="display: none"])');
    if (imgs.length === 0) return;
    
    imgs[carouselIndices[projectId]].classList.remove('carousel-active');
    carouselIndices[projectId] = (carouselIndices[projectId] + dir + imgs.length) % imgs.length;
    imgs[carouselIndices[projectId]].classList.add('carousel-active');
}

function syncGalleryHeight() {
    const container = document.getElementById('gallery-container');
    const activeRow = container.querySelector('.gallery-row.is-active');
    if (activeRow) {
        container.style.height = activeRow.offsetHeight + 'px';
    }
}

// --- About Carousel ---
function initAboutCarousel() {
    const aboutCards = document.querySelectorAll('.about-text');
    const aboutPrevBtn = document.getElementById('about-prev-btn');
    const aboutNextBtn = document.getElementById('about-next-btn');
    const aboutMobileNav = document.getElementById('about-mobile-nav');
    let aboutActiveCardIndex = 0;

    if (aboutCards.length > 0) {
        aboutCards[0].classList.add('about-active');
    }

    const repositionMobileNav = () => {
        if (window.innerWidth <= 640 && aboutMobileNav) {
            const activeCard = aboutCards[aboutActiveCardIndex];
            if (activeCard) activeCard.after(aboutMobileNav);
        }
    };

    const goToCard = (index) => {
        if (index === aboutActiveCardIndex) return;
        aboutCards[aboutActiveCardIndex].classList.remove('about-active');
        aboutActiveCardIndex = index;
        aboutCards[aboutActiveCardIndex].classList.add('about-active');
        repositionMobileNav();
    };

    aboutPrevBtn.addEventListener('click', () => {
        const newIndex = (aboutActiveCardIndex - 1 + aboutCards.length) % aboutCards.length;
        goToCard(newIndex);
    });
    aboutNextBtn.addEventListener('click', () => {
        const newIndex = (aboutActiveCardIndex + 1) % aboutCards.length;
        goToCard(newIndex);
    });

    [aboutPrevBtn, aboutNextBtn].forEach(btn => {
        btn.addEventListener('mouseenter', () => btn.style.background = '#e77bb8');
        btn.addEventListener('mouseleave', () => btn.style.background = 'var(--pink)');
    });

    aboutCards.forEach((card, idx) => {
        card.addEventListener('click', () => goToCard(idx));
    });

    repositionMobileNav();
    window.addEventListener('resize', repositionMobileNav);
}

// --- Scroll Reveal ---
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// --- Modal ---
function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.remove('open');
    setTimeout(() => {
        document.getElementById('modal-form-view').style.display = 'block';
        document.getElementById('modal-confirmation-view').style.display = 'none';
        document.getElementById('contact-form').reset();
        document.getElementById('dynamic-fields').innerHTML = '';
        document.getElementById('inquiry-type').value = '';
    }, 300);
}

function openContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.add('open');
    setTimeout(() => {
        document.getElementById('inquiry-type').focus();
    }, 100);
}

// =============================================
//  Dynamic Form Fields
// =============================================

function generateCollaborationFields() {
    return `
        <div style="margin-bottom:20px;">
            <label for="collab-detail" class="typo-h5" style="display:block; margin-bottom:8px;">Project Details</label>
            <textarea id="collab-detail" placeholder="Tell me about your project, goals, timeline..." style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:100px; resize:vertical;"></textarea>
        </div>
        <div style="margin-bottom:20px;">
            <label class="typo-h5" style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                <input type="checkbox" id="collab-paid-checkbox" style="width:18px; height:18px; cursor:pointer;">
                This is a paid collaboration
            </label>
        </div>
        <div id="collab-budget-wrap" style="display:none; margin-bottom:20px;">
            <label for="collab-budget" class="typo-h5" style="display:block; margin-bottom:8px;">Estimated Budget</label>
            <div style="display:flex; gap:8px;">
                <select id="collab-currency" style="padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; background:white;">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="IDR">IDR</option>
                    <option value="GBP">GBP</option>
                </select>
                <input type="number" id="collab-budget" placeholder="Amount" style="flex:1; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem;">
            </div>
        </div>
        <div id="collab-unpaid-wrap" style="display:none; margin-bottom:20px;">
            <label for="collab-unpaid-detail" class="typo-h5" style="display:block; margin-bottom:8px;">Compensation / Trade Details</label>
            <textarea id="collab-unpaid-detail" placeholder="What can you offer in return? (e.g., exposure, product, cross-promotion, etc.)" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:80px; resize:vertical;"></textarea>
        </div>
    `;
}

function generateCommissionFields() {
    return `
        <div style="margin-bottom:20px;">
            <label for="commission-type" class="typo-h5" style="display:block; margin-bottom:8px;">Commission Type</label>
            <select id="commission-type" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; background:white;">
                <option value="">Select type...</option>
                <option value="character">Character</option>
                <option value="environment">Environment</option>
                <option value="items-icons">Items / Icons</option>
                <option value="ui-ux">UI / UX</option>
                <option value="other">Other</option>
            </select>
        </div>
        <div id="commission-other-wrap" style="display:none; margin-bottom:20px;">
            <label for="commission-other-type" class="typo-h5" style="display:block; margin-bottom:8px;">Specify Type</label>
            <input type="text" id="commission-other-type" placeholder="e.g., Animation, 3D Model, etc." style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem;">
        </div>
        <div style="margin-bottom:20px;">
            <label class="typo-h5" style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                <input type="checkbox" id="commission-animated-checkbox" style="width:18px; height:18px; cursor:pointer;">
                Includes animation
            </label>
        </div>
        <div style="margin-bottom:20px;">
            <label for="commission-detail" class="typo-h5" style="display:block; margin-bottom:8px;">Project Details</label>
            <textarea id="commission-detail" placeholder="Describe what you need:&#10;• Subject / character description&#10;• Canvas size / resolution&#10;• Animation details (if applicable): duration, framerate, what should be animated&#10;• References / mood board links&#10;• Deadline (if any)" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:140px; resize:vertical;"></textarea>
        </div>
        <div style="margin-bottom:20px;">
            <label for="commission-budget" class="typo-h5" style="display:block; margin-bottom:8px;">Estimated Budget</label>
            <div style="display:flex; gap:8px;">
                <select id="commission-currency" style="padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; background:white;">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="IDR">IDR</option>
                    <option value="GBP">GBP</option>
                </select>
                <input type="number" id="commission-budget" placeholder="Amount" style="flex:1; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem;">
            </div>
        </div>
    `;
}

function generateOtherFields() {
    return `
        <div style="margin-bottom:20px;">
            <label for="other-detail" class="typo-h5" style="display:block; margin-bottom:8px;">Details</label>
            <textarea id="other-detail" placeholder="Tell me what you're looking for..." style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:120px; resize:vertical;"></textarea>
        </div>
    `;
}

function setupDynamicForm() {
    const inquiryType = document.getElementById('inquiry-type');
    const dynamicFields = document.getElementById('dynamic-fields');
    const contactInfoFields = document.getElementById('contact-info-fields');
    const submitBtn = document.getElementById('modal-submit-btn');

    function renderFields() {
        const type = inquiryType.value;
        
        // Reset
        dynamicFields.innerHTML = '';
        
        if (type === 'collaboration') {
            dynamicFields.innerHTML = generateCollaborationFields();
            setupCollaborationListeners();
            contactInfoFields.style.display = 'block';
            submitBtn.style.display = 'block';
        } else if (type === 'commission') {
            dynamicFields.innerHTML = generateCommissionFields();
            setupCommissionListeners();
            contactInfoFields.style.display = 'block';
            submitBtn.style.display = 'block';
        } else if (type === 'other') {
            dynamicFields.innerHTML = generateOtherFields();
            contactInfoFields.style.display = 'block';
            submitBtn.style.display = 'block';
        } else {
            contactInfoFields.style.display = 'none';
            submitBtn.style.display = 'none';
        }
    }

    inquiryType.addEventListener('change', renderFields);
}

function generateCollaborationFields() {
    return `
        <div style="margin-bottom:20px;">
            <label for="collab-detail" class="typo-h5" style="display:block; margin-bottom:8px;">Tell me about the project</label>
            <textarea id="collab-detail" placeholder="What's the idea? Goals, timeline, scope — spill the details!" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:100px; resize:vertical;"></textarea>
        </div>
        <div style="margin-bottom:20px;">
            <label class="typo-h5" style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                <input type="checkbox" id="collab-paid-checkbox" style="width:18px; height:18px; cursor:pointer;">
                This is a paid collaboration
            </label>
        </div>
        <div id="collab-budget-wrap" style="display:none; margin-bottom:20px;">
            <label for="collab-budget" class="typo-h5" style="display:block; margin-bottom:8px;">Budget range</label>
            <div style="display:flex; gap:8px;">
                <select id="collab-currency" style="padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; background:white;">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="IDR">IDR</option>
                    <option value="GBP">GBP</option>
                </select>
                <input type="number" id="collab-budget" placeholder="Amount" style="flex:1; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem;">
            </div>
        </div>
        <div id="collab-unpaid-wrap" style="display:none; margin-bottom:20px;">
            <label for="collab-unpaid-detail" class="typo-h5" style="display:block; margin-bottom:8px;">What's in it for both of us?</label>
            <textarea id="collab-unpaid-detail" placeholder="e.g., exposure, cross-promo, trade, or anything else you can offer" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:80px; resize:vertical;"></textarea>
        </div>
    `;
}

function generateCommissionFields() {
    return `
        <div style="margin-bottom:20px;">
            <label for="commission-type" class="typo-h5" style="display:block; margin-bottom:8px;">What kind of work do you need?</label>
            <select id="commission-type" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; background:white;">
                <option value="">Pick one...</option>
                <option value="character">Character</option>
                <option value="environment">Environment</option>
                <option value="items-icons">Items / Icons</option>
                <option value="ui-ux">UI / UX</option>
                <option value="other">Something else</option>
            </select>
        </div>
        <div id="commission-other-wrap" style="display:none; margin-bottom:20px;">
            <label for="commission-other-type" class="typo-h5" style="display:block; margin-bottom:8px;">What kind exactly?</label>
            <input type="text" id="commission-other-type" placeholder="e.g., Animation, 3D Model, Motion Graphics..." style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem;">
        </div>
        <div style="margin-bottom:20px;">
            <label class="typo-h5" style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                <input type="checkbox" id="commission-animated-checkbox" style="width:18px; height:18px; cursor:pointer;">
                This needs animation
            </label>
        </div>
        <div style="margin-bottom:20px;">
            <label for="commission-detail" class="typo-h5" style="display:block; margin-bottom:8px;">The nitty-gritty</label>
            <textarea id="commission-detail" placeholder="Lay it all out for me:&#10;• What should it look like? Describe the vibe, subject, style&#10;• Canvas size or resolution&#10;• If animated — what moves? Duration? Framerate?&#10;• References or moodboard links are super helpful&#10;• Got a deadline? Let me know!" style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:140px; resize:vertical;"></textarea>
        </div>
        <div style="margin-bottom:20px;">
            <label for="commission-budget" class="typo-h5" style="display:block; margin-bottom:8px;">Your budget</label>
            <div style="display:flex; gap:8px;">
                <select id="commission-currency" style="padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; background:white;">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="IDR">IDR</option>
                    <option value="GBP">GBP</option>
                </select>
                <input type="number" id="commission-budget" placeholder="Amount" style="flex:1; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem;">
            </div>
        </div>
    `;
}

function generateOtherFields() {
    return `
        <div style="margin-bottom:20px;">
            <label for="other-detail" class="typo-h5" style="display:block; margin-bottom:8px;">What's on your mind?</label>
            <textarea id="other-detail" placeholder="Anything goes — just tell me what you're looking for and I'll let you know if I can help." style="width:100%; padding:12px; border:1px solid #ccc; border-radius:6px; font-family:'Okomito',sans-serif; font-size:1rem; min-height:120px; resize:vertical;"></textarea>
        </div>
    `;
}

function collectFormData() {
    const inquiryType = document.getElementById('inquiry-type').value;
    const name = document.getElementById('modal-name-input').value.trim();
    const contact = document.getElementById('modal-contact-input').value.trim();
    
    let data = { inquiryType, name, contact };

    if (inquiryType === 'collaboration') {
        data.detail = document.getElementById('collab-detail')?.value || '';
        const isPaid = document.getElementById('collab-paid-checkbox')?.checked || false;
        data.isPaid = isPaid;
        if (isPaid) {
            data.currency = document.getElementById('collab-currency')?.value || 'USD';
            data.budget = document.getElementById('collab-budget')?.value || '';
        } else {
            data.unpaidDetail = document.getElementById('collab-unpaid-detail')?.value || '';
        }
    } else if (inquiryType === 'commission') {
        data.commissionType = document.getElementById('commission-type')?.value || '';
        if (data.commissionType === 'other') {
            data.commissionOtherType = document.getElementById('commission-other-type')?.value || '';
        }
        data.isAnimated = document.getElementById('commission-animated-checkbox')?.checked || false;
        data.detail = document.getElementById('commission-detail')?.value || '';
        data.currency = document.getElementById('commission-currency')?.value || 'USD';
        data.budget = document.getElementById('commission-budget')?.value || '';
    } else if (inquiryType === 'other') {
        data.detail = document.getElementById('other-detail')?.value || '';
    }

    return data;
}

function validateFormData(data) {
    if (!data.inquiryType) return 'Please pick an inquiry type first';
    if (!data.name) return 'What should I call you?';
    if (!data.contact) return 'I need a way to reach you — email, Discord, or Instagram works';
    
    if (data.inquiryType === 'collaboration') {
        if (!data.detail) return 'Give me a quick rundown of the project';
        if (data.isPaid && !data.budget) return 'What\'s the budget looking like?';
    } else if (data.inquiryType === 'commission') {
        if (!data.commissionType) return 'What kind of work is it?';
        if (data.commissionType === 'other' && !data.commissionOtherType) return 'Can you specify the type of work?';
        if (!data.detail) return 'I need some details to work with';
        if (!data.budget) return 'What budget range are we talking?';
    } else if (data.inquiryType === 'other') {
        if (!data.detail) return 'Tell me a bit about what you need';
    }
    
    return null;
}

function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.remove('open');
    setTimeout(() => {
        document.getElementById('modal-form-view').style.display = 'block';
        document.getElementById('modal-confirmation-view').style.display = 'none';
        document.getElementById('contact-form').reset();
        document.getElementById('dynamic-fields').innerHTML = '';
        document.getElementById('contact-info-fields').style.display = 'none';
        document.getElementById('modal-submit-btn').style.display = 'none';
        document.getElementById('inquiry-type').value = '';
    }, 300);
}

async function handleContactFormSubmit(event) {
    event.preventDefault();
    
    const data = collectFormData();
    
    const errorMsg = document.getElementById('contact-form-error');
    const validationError = validateFormData(data);
    
    if (validationError) {
        errorMsg.textContent = validationError;
        errorMsg.style.display = 'block';
        return;
    }
    
    errorMsg.style.display = 'none';
    
    const submitBtn = document.getElementById('modal-submit-btn');
    const originalText = submitBtn.querySelector('span').textContent;
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Sending...';
    
    try {
        const response = await fetch('/.netlify/functions/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (!response.ok) throw new Error('Server error');
        
        document.getElementById('modal-form-view').style.display = 'none';
        document.getElementById('modal-confirmation-view').style.display = 'block';
    } catch (err) {
        console.error('Failed to send message:', err);
        errorMsg.textContent = 'Failed to send message. Please try again.';
        errorMsg.style.display = 'block';
    } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = originalText;
    }
}

// --- Helper untuk swap gambar ---
function safelyMirrorSwapImage(swapElementId, targetSelectors) {
    const swapImg = document.getElementById(swapElementId);
    if (!swapImg) return;
    
    const mirrorImage = () => {
        const src = swapImg?.getAttribute('src');
        if (src && !src.startsWith('data:')) {
            targetSelectors.forEach(selector => {
                const targetImg = document.querySelector(selector);
                if (targetImg) {
                    let retryCount = 0;
                    const maxRetries = 10;
                    const attemptSet = () => {
                        targetImg.setAttribute('src', src);
                        targetImg.onload = null;
                        targetImg.onerror = () => {
                            if (retryCount < maxRetries) {
                                retryCount++;
                                setTimeout(attemptSet, Math.pow(2, retryCount) * 100);
                            }
                        };
                    };
                    attemptSet();
                }
            });
        }
    };
    
    mirrorImage();
    const observer = new MutationObserver(mirrorImage);
    observer.observe(swapImg, { attributes: true, attributeFilter: ['src'] });
}

// --- Data SDK ---
async function initDataSDK() {
    const result = await window.dataSdk.init({
        onDataChanged(data) {}
    });
    if (!result.isOk) {
        console.error('Failed to initialize Data SDK');
    }
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initDataSDK();
    initAboutCarousel();
    syncGalleryHeight();
    setupDynamicForm();
    
    document.getElementById('hero-explore-btn').addEventListener('click', () => {
        document.getElementById('work-section').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('hero-contact-btn').addEventListener('click', openContactModal);
    document.getElementById('contact-open-btn').addEventListener('click', openContactModal);
    document.getElementById('modal-close-btn').addEventListener('click', closeContactModal);
    document.getElementById('modal-confirmation-close-btn').addEventListener('click', closeContactModal);
    
    // HANYA ini — jangan ada listener click pada modal-submit-btn
    document.getElementById('contact-form').addEventListener('submit', handleContactFormSubmit);
    
    document.getElementById('contact-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('contact-modal')) {
            closeContactModal();
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.getElementById('contact-modal').classList.contains('open')) {
            closeContactModal();
        }
    });
    
    projectIds.forEach(projectId => {
        const row = document.querySelector(`.gallery-row[data-project-id="${projectId}"]`);
        if (!row) return;
        row.querySelector('.left-arrow').addEventListener('click', () => changeSlide(projectId, -1));
        row.querySelector('.right-arrow').addEventListener('click', () => changeSlide(projectId, 1));
        row.querySelector('.prev-btn').addEventListener('click', scrollToPreviousProject);
        row.querySelector('.next-btn').addEventListener('click', scrollToNextProject);
    });
    
    window.addEventListener('resize', syncGalleryHeight);
    document.querySelectorAll('.carousel-wrap img').forEach(img => {
        img.addEventListener('load', syncGalleryHeight);
    });
    
    safelyMirrorSwapImage('swap-project-1-image-1', ['.gallery-row[data-project-id="project-1"] .carousel-wrap img:nth-child(1)']);
    safelyMirrorSwapImage('swap-project-1-image-2', ['.gallery-row[data-project-id="project-1"] .carousel-wrap img:nth-child(2)']);
    safelyMirrorSwapImage('swap-first-project-image-3', ['.gallery-row[data-project-id="project-1"] .carousel-wrap img:nth-child(3)']);
    safelyMirrorSwapImage('swap-project-2-image-1', ['.gallery-row[data-project-id="project-2"] .carousel-wrap img:nth-child(1)']);
    safelyMirrorSwapImage('swap-project-2-image-2', ['.gallery-row[data-project-id="project-2"] .carousel-wrap img:nth-child(2)']);
    safelyMirrorSwapImage('swap-project-2-image-3', ['.gallery-row[data-project-id="project-2"] .carousel-wrap img:nth-child(3)']);
    safelyMirrorSwapImage('swap-project-3-image-1', ['.gallery-row[data-project-id="project-3"] .carousel-wrap img:nth-child(1)']);
    safelyMirrorSwapImage('swap-project-3-image-2', ['.gallery-row[data-project-id="project-3"] .carousel-wrap img:nth-child(2)']);
    safelyMirrorSwapImage('swap-project-3-image-3', ['.gallery-row[data-project-id="project-3"] .carousel-wrap img:nth-child(3)']);
    safelyMirrorSwapImage('swap-project-4-image-1', ['.gallery-row[data-project-id="project-4"] .carousel-wrap img:nth-child(1)']);
    safelyMirrorSwapImage('swap-project-4-image-2', ['.gallery-row[data-project-id="project-4"] .carousel-wrap img:nth-child(2)']);
    safelyMirrorSwapImage('swap-project-4-image-3', ['.gallery-row[data-project-id="project-4"] .carousel-wrap img:nth-child(3)']);
    
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.reveal-el').forEach(el => el.classList.add('revealed'));
    } else {
        document.querySelectorAll('.reveal-el').forEach(el => revealObserver.observe(el));
        setTimeout(() => {
            document.querySelectorAll('.reveal-el:not(.revealed)').forEach(el => el.classList.add('revealed'));
        }, 100);
    }
});
