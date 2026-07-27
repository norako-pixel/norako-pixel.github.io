// =============================================
//  Portfolio Script
//  (Webhook Discord dipindah ke backend)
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

// --- Modal & Form ---
function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.remove('open');
    setTimeout(() => {
        document.getElementById('modal-form-view').style.display = 'block';
        document.getElementById('modal-confirmation-view').style.display = 'none';
        document.getElementById('contact-form').reset();
    }, 300);
}

function openContactModal() {
    const modal = document.getElementById('contact-modal');
    modal.classList.add('open');
    setTimeout(() => {
        document.getElementById('modal-name-input').focus();
    }, 100);
}

// --- Form Handler (AMAN, tanpa webhook di frontend) ---
async function handleContactFormSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('modal-name-input').value.trim();
    const email = document.getElementById('modal-email-input').value.trim();
    const message = document.getElementById('modal-message-input').value.trim();
    
    let errorMsg = document.getElementById('contact-form-error');
    if (!errorMsg) {
        errorMsg = document.createElement('p');
        errorMsg.id = 'contact-form-error';
        errorMsg.style.color = '#830c0e';
        errorMsg.style.fontSize = '0.9rem';
        errorMsg.style.marginBottom = '16px';
        errorMsg.style.textAlign = 'center';
        document.getElementById('contact-form').prepend(errorMsg);
    }
    
    if (!name || !email || !message) {
        errorMsg.textContent = 'Please fill in all fields';
        errorMsg.style.display = 'block';
        return;
    }
    
    errorMsg.style.display = 'none';
    const submitBtn = document.getElementById('modal-submit-btn');
    const originalText = submitBtn.querySelector('span').textContent;
    submitBtn.disabled = true;
    submitBtn.querySelector('span').textContent = 'Sending...';
    
    try {
        // Kirim ke backend endpoint (ganti dengan URL asli dari serverless function kamu)
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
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
        onDataChanged(data) {
            // tidak ada update UI
        }
    });
    if (!result.isOk) {
        console.error('Failed to initialize Data SDK');
    }
}

// --- Inisialisasi setelah DOM siap ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initDataSDK();
    initAboutCarousel();
    syncGalleryHeight();
    
    // Tombol utama
    document.getElementById('hero-explore-btn').addEventListener('click', () => {
        document.getElementById('work-section').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('hero-contact-btn').addEventListener('click', openContactModal);
    document.getElementById('contact-open-btn').addEventListener('click', openContactModal);
    document.getElementById('modal-close-btn').addEventListener('click', closeContactModal);
    document.getElementById('modal-submit-btn').addEventListener('click', (e) => {
        e.preventDefault();
        handleContactFormSubmit(e);
    });
    document.getElementById('modal-confirmation-close-btn').addEventListener('click', closeContactModal);
    
    // Form submit (Enter)
    document.getElementById('contact-form').addEventListener('submit', handleContactFormSubmit);
    
    // Klik di luar modal
    document.getElementById('contact-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('contact-modal')) {
            closeContactModal();
        }
    });
    // ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.getElementById('contact-modal').classList.contains('open')) {
            closeContactModal();
        }
    });
    
    // Carousel & navigasi proyek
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
    
    // Mirror swap images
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
    
    // Reveal animations
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.reveal-el').forEach(el => el.classList.add('revealed'));
    } else {
        document.querySelectorAll('.reveal-el').forEach(el => revealObserver.observe(el));
        setTimeout(() => {
            document.querySelectorAll('.reveal-el:not(.revealed)').forEach(el => el.classList.add('revealed'));
        }, 100);
    }
});
