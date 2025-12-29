// Netflix Clone Interactivity

document.addEventListener('DOMContentLoaded', () => {
    // FAQ Accordion
    const faqBoxes = document.querySelectorAll('.faqbox');

    faqBoxes.forEach(box => {
        box.addEventListener('click', () => {
            // Toggle active class on button (for icon rotation)
            box.classList.toggle('active');

            // Find the answer div (next sibling)
            const answer = box.nextElementSibling;
            if (answer && answer.classList.contains('faq-answer')) {
                answer.classList.toggle('show');
            }
        });
    });

    // Navigation Buttons Logic
    const signInBtn = document.querySelector('.btn-red-sm');
    if (signInBtn) {
        signInBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    const getStartedBtn = document.querySelector('.hero-buttons .btn-red');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
             // Simple interaction check, maybe email validation later
             const emailInput = document.querySelector('.hero-buttons input');
             if(emailInput && emailInput.value) {
                console.log("Email captured:", emailInput.value);
                window.location.href = 'login.html?email=' + encodeURIComponent(emailInput.value);
             } else {
                 alert("Please enter your email address.");
             }
        });
    }
});
