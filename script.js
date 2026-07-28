// =============================================
//  Portfolio Script
// =============================================

// --- Navbar ---
function initNavbar() {
    const toggle = document.getElementById('navbar-toggle');
    const links = document.getElementById('navbar-links');
    const iconMenu = toggle.querySelector('.icon-menu');
    const iconClose = toggle.querySelector('.icon-close');

    toggle.addEventListener('click', () => {
        const isOpen = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        iconMenu.style.display = isOpen ? 'none' : 'block';
        iconClose.style.display = isOpen ? 'block' : 'none';
    });

    // Close mobile menu after clicking a link
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            iconMenu.style.display = 'block';
            iconClose.style.display = 'none';
        });
    });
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
        document.getElementById('contact-info-fields').style.display = 'none';
        document.getElementById('modal-submit-btn').style.display = 'none';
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
        <div class="form-field">
            <label for="collab-detail" class="typo-h5 form-label">Tell me about the project</label>
            <textarea id="collab-detail" class="form-input" placeholder="What's the idea? Goals, timeline, scope — spill the details!"></textarea>
        </div>
        <div class="form-field">
            <label class="typo-h5" style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                <input type="checkbox" id="collab-paid-checkbox" style="width:18px; height:18px; cursor:pointer;">
                This is a paid collaboration
            </label>
        </div>
        <div id="collab-budget-wrap" class="form-field" style="display:none;">
            <label for="collab-budget" class="typo-h5 form-label">Budget range</label>
            <div style="display:flex; gap:8px;">
                <select id="collab-currency" class="form-input" style="flex:0 0 90px;">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="IDR">IDR</option>
                    <option value="GBP">GBP</option>
                </select>
                <input type="number" id="collab-budget" class="form-input" placeholder="Amount" style="flex:1;">
            </div>
        </div>
        <div id="collab-unpaid-wrap" class="form-field" style="display:none;">
            <label for="collab-unpaid-detail" class="typo-h5 form-label">What's in it for both of us?</label>
            <textarea id="collab-unpaid-detail" class="form-input" placeholder="e.g., exposure, cross-promo, trade, or anything else you can offer"></textarea>
        </div>
    `;
}

function generateCommissionFields() {
    return `
        <div class="form-field">
            <label for="commission-type" class="typo-h5 form-label">What kind of work do you need?</label>
            <select id="commission-type" class="form-input">
                <option value="">Pick one...</option>
                <option value="character">Character</option>
                <option value="environment">Environment</option>
                <option value="items-icons">Items / Icons</option>
                <option value="ui-ux">UI / UX</option>
                <option value="other">Something else</option>
            </select>
        </div>
        <div id="commission-other-wrap" class="form-field" style="display:none;">
            <label for="commission-other-type" class="typo-h5 form-label">What kind exactly?</label>
            <input type="text" id="commission-other-type" class="form-input" placeholder="e.g., Animation, 3D Model, Motion Graphics...">
        </div>
        <div class="form-field">
            <label class="typo-h5" style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                <input type="checkbox" id="commission-animated-checkbox" style="width:18px; height:18px; cursor:pointer;">
                This needs animation
            </label>
        </div>
        <div class="form-field">
            <label for="commission-detail" class="typo-h5 form-label">The nitty-gritty</label>
            <textarea id="commission-detail" class="form-input" style="min-height:140px;" placeholder="Lay it all out for me:&#10;• What should it look like? Describe the vibe, subject, style&#10;• Canvas size or resolution&#10;• If animated — what moves? Duration? Framerate?&#10;• References or moodboard links are super helpful&#10;• Got a deadline? Let me know!"></textarea>
        </div>
        <div class="form-field">
            <label for="commission-budget" class="typo-h5 form-label">Your budget</label>
            <div style="display:flex; gap:8px;">
                <select id="commission-currency" class="form-input" style="flex:0 0 90px;">
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="IDR">IDR</option>
                    <option value="GBP">GBP</option>
                </select>
                <input type="number" id="commission-budget" class="form-input" placeholder="Amount" style="flex:1;">
            </div>
        </div>
    `;
}

function generateOtherFields() {
    return `
        <div class="form-field">
            <label for="other-detail" class="typo-h5 form-label">What's on your mind?</label>
            <textarea id="other-detail" class="form-input" placeholder="Anything goes — just tell me what you're looking for and I'll let you know if I can help."></textarea>
        </div>
    `;
}

function setupCollaborationListeners() {
    const checkbox = document.getElementById('collab-paid-checkbox');
    const budgetWrap = document.getElementById('collab-budget-wrap');
    const unpaidWrap = document.getElementById('collab-unpaid-wrap');
    checkbox.addEventListener('change', () => {
        budgetWrap.style.display = checkbox.checked ? 'block' : 'none';
        unpaidWrap.style.display = checkbox.checked ? 'none' : 'block';
    });
    // default: unpaid view shown until checked
    unpaidWrap.style.display = 'block';
}

function setupCommissionListeners() {
    const typeSelect = document.getElementById('commission-type');
    const otherWrap = document.getElementById('commission-other-wrap');
    typeSelect.addEventListener('change', () => {
        otherWrap.style.display = typeSelect.value === 'other' ? 'block' : 'none';
    });
}

function setupDynamicForm() {
    const inquiryType = document.getElementById('inquiry-type');
    const dynamicFields = document.getElementById('dynamic-fields');
    const contactInfoFields = document.getElementById('contact-info-fields');
    const submitBtn = document.getElementById('modal-submit-btn');

    function renderFields() {
        const type = inquiryType.value;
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
        if (data.isPaid && !data.budget) return "What's the budget looking like?";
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

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initNavbar();
    setupDynamicForm();

    document.getElementById('contact-open-btn').addEventListener('click', openContactModal);
    document.getElementById('navbar-contact-btn').addEventListener('click', (e) => {
        e.preventDefault();
        openContactModal();
    });
    document.getElementById('modal-close-btn').addEventListener('click', closeContactModal);
    document.getElementById('modal-confirmation-close-btn').addEventListener('click', closeContactModal);
    document.getElementById('contact-form').addEventListener('submit', handleContactFormSubmit);

    document.getElementById('contact-modal').addEventListener('click', (e) => {
        if (e.target === document.getElementById('contact-modal')) closeContactModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.getElementById('contact-modal').classList.contains('open')) {
            closeContactModal();
        }
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('.reveal-el').forEach(el => el.classList.add('revealed'));
    } else {
        document.querySelectorAll('.reveal-el').forEach(el => revealObserver.observe(el));
        setTimeout(() => {
            document.querySelectorAll('.reveal-el:not(.revealed)').forEach(el => el.classList.add('revealed'));
        }, 100);
    }
});
