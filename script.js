/**
 * Netflix Clone - Premium Portfolio JavaScript
 * Handles: FAQ, Login validation, Browse nav, Row scrolling,
 *          Hover cards, Movie modal, My List (localStorage),
 *          Search toggle, Profile dropdown, Scroll reveal
 */

/* ============================================================
   DATA - Movie database for the modal
   ============================================================ */
const MOVIES = {
    0: {
        title: 'The Witcher',
        img: 'https://image.tmdb.org/t/p/original/b0WmHGc8LHTdGCpceghAIsyYF3a.jpg',
        desc: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.',
        director: 'Lauren Schmidt Hissrich', year: '2019–2023', rating: '97% Match · TV-MA',
        cast: 'Henry Cavill, Freya Allan, Anya Chalotra, Joey Batey',
        genres: 'Fantasy · Action · Drama',
        similar: [
            { title: 'Stranger Things', img: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg' },
            { title: 'The Last Kingdom', img: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' },
            { title: 'Shadow & Bone', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
        ]
    },
    1: {
        title: 'The Shawshank Redemption',
        img: 'https://image.tmdb.org/t/p/w780/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
        desc: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
        director: 'Frank Darabont', year: '1994', rating: '98% Match · U/A 13+',
        cast: 'Tim Robbins, Morgan Freeman, Bob Gunton, William Sadler',
        genres: 'Drama · Crime',
        similar: [
            { title: 'The Godfather', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
            { title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
            { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
        ]
    },
    2: {
        title: 'The Godfather',
        img: 'https://image.tmdb.org/t/p/w780/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
        desc: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.',
        director: 'Francis Ford Coppola', year: '1972', rating: '96% Match · U/A 16+',
        cast: 'Marlon Brando, Al Pacino, James Caan, Diane Keaton',
        genres: 'Crime · Drama',
        similar: [
            { title: 'The Shawshank Redemption', img: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
            { title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
            { title: 'Fight Club', img: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' },
        ]
    },
    3: {
        title: 'The Lord of the Rings',
        img: 'https://image.tmdb.org/t/p/w780/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
        desc: 'A meek Hobbit and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth.',
        director: 'Peter Jackson', year: '2001', rating: '94% Match · U/A 13+',
        cast: 'Elijah Wood, Ian McKellen, Viggo Mortensen, Orlando Bloom',
        genres: 'Fantasy · Adventure · Drama',
        similar: [
            { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
            { title: 'Star Wars', img: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' },
            { title: 'Avatar', img: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg' },
        ]
    },
    4: {
        title: 'Inception',
        img: 'https://image.tmdb.org/t/p/w780/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
        desc: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        director: 'Christopher Nolan', year: '2010', rating: '97% Match · U/A 13+',
        cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy',
        genres: 'Sci-Fi · Thriller · Action',
        similar: [
            { title: 'Interstellar', img: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' },
            { title: 'The Dark Knight', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
            { title: 'The Shawshank Redemption', img: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
        ]
    },
};

// Fill in remaining movies with defaults
for (let i = 5; i <= 20; i++) {
    if (!MOVIES[i]) {
        MOVIES[i] = {
            title: 'Movie ' + i, img: '', desc: 'An amazing film you need to watch.',
            director: 'Various', year: '2023', rating: '90% Match',
            cast: 'Famous Actor, Another Actor', genres: 'Action · Drama',
            similar: [
                { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
                { title: 'The Godfather', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
                { title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
            ]
        };
    }
}

/* ============================================================
   MY LIST - localStorage
   ============================================================ */
function getMyList() {
    try { return JSON.parse(localStorage.getItem('nf_mylist') || '[]'); } catch { return []; }
}
function saveMyList(list) {
    localStorage.setItem('nf_mylist', JSON.stringify(list));
}
function isInMyList(id) {
    return getMyList().includes(String(id));
}
function toggleMyList(id) {
    const list = getMyList();
    const sid = String(id);
    const idx = list.indexOf(sid);
    if (idx === -1) { list.push(sid); } else { list.splice(idx, 1); }
    saveMyList(list);
    return idx === -1; // true = added
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');

            // Close all
            document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
            btn.setAttribute('aria-expanded', 'false');

            // Toggle clicked
            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

/* ============================================================
   SCROLL REVEAL (landing page feature sections)
   ============================================================ */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

/* ============================================================
   LANDING PAGE - Email CTA validation
   ============================================================ */
function initLandingCTA() {
    function handleGetStarted(emailInput, errorEl) {
        if (!emailInput || !errorEl) return;
        const btn = emailInput.closest('div')?.querySelector('button') ||
            document.getElementById('heroGetStarted') ||
            document.getElementById('faqGetStarted');

        function submit() {
            const val = emailInput.value.trim();
            const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
            if (!valid) {
                emailInput.classList.add('error');
                errorEl.classList.add('visible');
                emailInput.focus();
                return;
            }
            emailInput.classList.remove('error');
            errorEl.classList.remove('visible');
            window.location.href = 'login.html?email=' + encodeURIComponent(val);
        }

        emailInput.addEventListener('input', () => {
            if (emailInput.classList.contains('error')) {
                emailInput.classList.remove('error');
                errorEl.classList.remove('visible');
            }
        });
        emailInput.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });

        const heroBtn = document.getElementById('heroGetStarted');
        const faqBtn = document.getElementById('faqGetStarted');
        if (heroBtn) heroBtn.addEventListener('click', () => {
            if (emailInput.id === 'heroEmail') submit();
        });
        if (faqBtn) faqBtn.addEventListener('click', () => {
            if (emailInput.id === 'faqEmail') submit();
        });
    }

    const heroEmail = document.getElementById('heroEmail');
    const heroError = document.getElementById('heroEmailError');
    const faqEmail = document.getElementById('faqEmail');

    if (heroEmail && heroError) {
        handleGetStarted(heroEmail, heroError);
        document.getElementById('heroGetStarted')?.addEventListener('click', () => {
            const val = heroEmail.value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                heroEmail.classList.add('error');
                heroError.classList.add('visible');
                heroEmail.focus();
            } else {
                window.location.href = 'login.html?email=' + encodeURIComponent(val);
            }
        });
    }
    if (faqEmail) {
        document.getElementById('faqGetStarted')?.addEventListener('click', () => {
            const val = faqEmail.value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                faqEmail.style.borderColor = '#e50914';
                faqEmail.focus();
            } else {
                window.location.href = 'login.html?email=' + encodeURIComponent(val);
            }
        });
    }
}

/* ============================================================
   LOGIN PAGE - Form validation & password toggle
   ============================================================ */
function initLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    // Pre-fill email from URL param
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get('email');
    const emailInput = document.getElementById('loginEmail');
    if (emailParam && emailInput) emailInput.value = emailParam;

    // Password toggle
    const pwdInput = document.getElementById('loginPassword');
    const pwdToggle = document.getElementById('pwdToggle');
    if (pwdToggle && pwdInput) {
        pwdToggle.addEventListener('click', () => {
            if (pwdInput.type === 'password') {
                pwdInput.type = 'text';
                pwdToggle.textContent = 'HIDE';
            } else {
                pwdInput.type = 'password';
                pwdToggle.textContent = 'SHOW';
            }
        });
    }

    function showFeedback(inputEl, feedbackEl, msg, isError) {
        if (!feedbackEl) return;
        inputEl.classList.toggle('input-error', isError);
        inputEl.classList.toggle('input-success', !isError);
        feedbackEl.textContent = msg;
        feedbackEl.classList.toggle('visible', !!msg);
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        const emailEl = document.getElementById('loginEmail');
        const emailFb = document.getElementById('emailFeedback');
        const passwordEl = document.getElementById('loginPassword');
        const passFb = document.getElementById('passwordFeedback');

        let valid = true;

        if (!emailEl.value.trim()) {
            showFeedback(emailEl, emailFb, 'Please enter your email or phone number.', true);
            valid = false;
        } else {
            showFeedback(emailEl, emailFb, '', false);
        }

        if (!passwordEl.value.trim()) {
            showFeedback(passwordEl, passFb, 'Your password must contain between 4 and 60 characters.', true);
            valid = false;
        } else if (passwordEl.value.length < 4) {
            showFeedback(passwordEl, passFb, 'Your password must contain between 4 and 60 characters.', true);
            valid = false;
        } else {
            showFeedback(passwordEl, passFb, '', false);
        }

        if (valid) {
            // Simulate sign-in
            const btn = form.querySelector('.login-btn');
            btn.textContent = 'Signing in...';
            btn.disabled = true;
            setTimeout(() => { window.location.href = 'browse.html'; }, 800);
        }
    });
}

/* ============================================================
   BROWSE NAV - scroll behavior
   ============================================================ */
function initBrowseNav() {
    const nav = document.getElementById('browseNav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
}

/* ============================================================
   SEARCH TOGGLE
   ============================================================ */
function initSearch() {
    const searchWrapper = document.getElementById('navSearch');
    const searchBtn = document.getElementById('searchToggle');
    const searchInput = document.getElementById('searchInput');
    if (!searchWrapper || !searchBtn) return;

    searchBtn.addEventListener('click', () => {
        searchWrapper.classList.toggle('open');
        if (searchWrapper.classList.contains('open')) {
            searchInput?.focus();
        }
    });

    document.addEventListener('click', e => {
        if (!searchWrapper.contains(e.target)) {
            searchWrapper.classList.remove('open');
        }
    });
}

/* ============================================================
   PROFILE DROPDOWN
   ============================================================ */
function initProfileDropdown() {
    const profile = document.getElementById('navProfile');
    const toggle = document.getElementById('profileToggle');
    if (!profile || !toggle) return;

    toggle.addEventListener('click', e => {
        e.stopPropagation();
        profile.classList.toggle('open');
    });

    document.addEventListener('click', e => {
        if (!profile.contains(e.target)) profile.classList.remove('open');
    });
}

/* ============================================================
   ROW SCROLL ARROWS
   ============================================================ */
function initRowArrows() {
    document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
        const slider = wrapper.querySelector('.row-slider');
        const leftArrow = wrapper.querySelector('.slider-arrow.left');
        const rightArrow = wrapper.querySelector('.slider-arrow.right');
        if (!slider) return;

        const scrollAmount = () => slider.clientWidth * 0.75;

        leftArrow?.addEventListener('click', () => {
            slider.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
        });
        rightArrow?.addEventListener('click', () => {
            slider.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
        });
    });
}

/* ============================================================
   MY LIST BUTTONS (hc-add buttons in hover cards)
   ============================================================ */
function initMyListButtons() {
    function updateAllButtons(id) {
        const inList = isInMyList(id);
        document.querySelectorAll(`.hc-add[data-id="${id}"]`).forEach(btn => {
            btn.classList.toggle('added', inList);
            btn.title = inList ? 'Remove from My List' : 'Add to My List';
            btn.innerHTML = inList
                ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>'
                : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>';
        });
    }

    // Init state on load
    document.querySelectorAll('.hc-add[data-id]').forEach(btn => {
        updateAllButtons(btn.dataset.id);
        btn.addEventListener('click', e => {
            e.stopPropagation();
            toggleMyList(btn.dataset.id);
            updateAllButtons(btn.dataset.id);
        });
    });
}

/* ============================================================
   MOVIE MODAL
   ============================================================ */
let currentModalMovieId = null;

function openModal(movieId) {
    const modal = document.getElementById('movieModal');
    if (!modal) return;

    currentModalMovieId = movieId;
    const movie = MOVIES[movieId];
    if (!movie) return;

    // Populate
    document.getElementById('modalTitle').textContent = movie.title || '';
    document.getElementById('modalDesc').textContent = movie.desc || '';
    document.getElementById('modalDirector').textContent = movie.director || '';
    document.getElementById('modalYear').textContent = movie.year || '';
    document.getElementById('modalRating').textContent = movie.rating || '';
    document.getElementById('modalCast').textContent = movie.cast || '';
    document.getElementById('modalGenres').textContent = movie.genres || '';

    const heroImg = document.getElementById('modalHeroImg');
    const posterEl = document.querySelector(`[data-movie="${movieId}"] img`);
    heroImg.src = movie.img || posterEl?.src || '';
    heroImg.alt = movie.title || '';

    // Similar
    const similarGrid = document.getElementById('modalSimilar');
    similarGrid.innerHTML = '';
    (movie.similar || []).forEach(s => {
        const card = document.createElement('div');
        card.className = 'similar-card';
        card.innerHTML = `
      <img src="${s.img}" alt="${s.title}" loading="lazy" />
      <div class="similar-card-body">
        <div class="similar-card-title">${s.title}</div>
      </div>
    `;
        similarGrid.appendChild(card);
    });

    // My list button
    const addBtn = document.getElementById('modalAddBtn');
    if (addBtn) {
        const updateModalAdd = () => {
            const inList = isInMyList(movieId);
            addBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="white">${inList
                    ? '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>'
                    : '<path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/>'
                }</svg> ${inList ? 'In My List' : 'My List'}`;
        };
        updateModalAdd();
        addBtn.onclick = () => { toggleMyList(movieId); updateModalAdd(); };
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('movieModal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    currentModalMovieId = null;
}

function initModal() {
    const modal = document.getElementById('movieModal');
    const closeBtn = document.getElementById('modalClose');
    if (!modal) return;

    closeBtn?.addEventListener('click', closeModal);

    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeModal();
    });

    // Billboard More Info
    document.getElementById('billboardMoreInfo')?.addEventListener('click', () => {
        openModal(0);
    });

    // All hc-info buttons
    document.querySelectorAll('.hc-info[data-movie]').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            openModal(Number(btn.dataset.movie));
        });
    });

    // Movie card click (not on a button)
    document.querySelectorAll('.movie-card[data-movie]').forEach(card => {
        card.addEventListener('click', e => {
            if (!e.target.closest('button')) {
                openModal(Number(card.dataset.movie));
            }
        });
    });
}

/* ============================================================
   INIT - Run on DOM ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
    initFAQ();
    initScrollReveal();
    initLandingCTA();
    initLoginForm();
    initBrowseNav();
    initSearch();
    initProfileDropdown();
    initRowArrows();
    initMyListButtons();
    initModal();
});
