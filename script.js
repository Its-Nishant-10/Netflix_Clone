/* ============================================================
   NETFLIX CLONE — script.js (Full Rewrite)
   Central data + all page logic
   ============================================================ */

'use strict';

/* ─── MOVIE DATABASE ─────────────────────────────────────── */
const MOVIES = [
  {
    id: 1,
    title: 'Stranger Things',
    poster: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    year: 2016, rating: 'U/A 16+', runtime: 'TV Series', match: 96,
    genres: ['Sci-Fi', 'Horror', 'Drama'],
    director: 'The Duffer Brothers',
    cast: ['Millie Bobby Brown', 'Finn Wolfhard', 'Winona Ryder', 'David Harbour'],
    desc: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    tags: ['trending', 'originals', 'drama']
  },
  {
    id: 2,
    title: 'Wednesday',
    poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/9PqD3wSIjntyJDBzMNuxuKHjrEB.jpg',
    year: 2022, rating: 'U/A 13+', runtime: 'TV Series', match: 94,
    genres: ['Mystery', 'Comedy', 'Horror'],
    director: 'Tim Burton',
    cast: ['Jenna Ortega', 'Gwendoline Christie', 'Christina Ricci'],
    desc: 'Follows Wednesday Addams\' years as a student at Nevermore Academy, where she attempts to master her psychic ability, solve a murder mystery, and navigate new friendships.',
    tags: ['trending', 'originals', 'newrelease']
  },
  {
    id: 3,
    title: 'Money Heist',
    poster: 'https://image.tmdb.org/t/p/w500/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/1YZMlkADEMvVYXbGj9q9NfJK7jT.jpg',
    year: 2017, rating: 'A', runtime: '5 Seasons', match: 97,
    genres: ['Crime', 'Drama', 'Thriller'],
    director: 'Álex Pina',
    cast: ['Álvaro Morte', 'Úrsula Corberó', 'Itziar Ituño'],
    desc: 'An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history – stealing 2.4 billion euros from the Royal Mint of Spain.',
    tags: ['trending', 'originals', 'top10', 'drama']
  },
  {
    id: 4,
    title: 'Inception',
    poster: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    year: 2010, rating: 'U/A 13+', runtime: '2h 28m', match: 97,
    genres: ['Sci-Fi', 'Action', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
    desc: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    tags: ['trending', 'top10', 'action']
  },
  {
    id: 5,
    title: 'The Dark Knight',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/hkBaDkMWbLaf8B1lsLMoLDTWjbq.jpg',
    year: 2008, rating: 'U/A 13+', runtime: '2h 32m', match: 98,
    genres: ['Action', 'Crime', 'Drama'],
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine'],
    desc: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    tags: ['trending', 'top10', 'action', 'drama']
  },
  {
    id: 6,
    title: 'Interstellar',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    year: 2014, rating: 'U', runtime: '2h 49m', match: 95,
    genres: ['Sci-Fi', 'Drama', 'Adventure'],
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    desc: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    tags: ['top10', 'trending', 'drama']
  },
  {
    id: 7,
    title: 'The Shawshank Redemption',
    poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg',
    year: 1994, rating: 'U/A 13+', runtime: '2h 22m', match: 98,
    genres: ['Drama', 'Crime'],
    director: 'Frank Darabont',
    cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
    desc: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    tags: ['top10', 'drama']
  },
  {
    id: 8,
    title: 'The Godfather',
    poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/tmU7GeKVEMvvHRSgGpMeGf5aaFo.jpg',
    year: 1972, rating: 'U/A 16+', runtime: '2h 55m', match: 96,
    genres: ['Crime', 'Drama'],
    director: 'Francis Ford Coppola',
    cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
    desc: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    tags: ['top10', 'drama']
  },
  {
    id: 9,
    title: 'Pulp Fiction',
    poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/suaEOmPaS4DPv7fLRHjuYj7BnpP.jpg',
    year: 1994, rating: 'A', runtime: '2h 34m', match: 95,
    genres: ['Crime', 'Drama', 'Thriller'],
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
    desc: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    tags: ['top10', 'action']
  },
  {
    id: 10,
    title: 'Fight Club',
    poster: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/52AfXWuXCHn3UjD17rBruA9f5qb.jpg',
    year: 1999, rating: 'A', runtime: '2h 19m', match: 92,
    genres: ['Drama', 'Thriller'],
    director: 'David Fincher',
    cast: ['Brad Pitt', 'Edward Norton', 'Helena Bonham Carter'],
    desc: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much, much more.',
    tags: ['top10', 'drama', 'action']
  },
  {
    id: 11,
    title: 'The Last of Us',
    poster: 'https://image.tmdb.org/t/p/w500/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/o1KBBn4itLkp4t4JNqPjHXBVKjL.jpg',
    year: 2023, rating: 'A', runtime: 'TV Series', match: 99,
    genres: ['Horror', 'Action', 'Drama'],
    director: 'Craig Mazin',
    cast: ['Pedro Pascal', 'Bella Ramsey', 'Gabriel Luna'],
    desc: 'After a global catastrophe, a hardened survivor takes charge of a 14-year-old girl who may be humanity\'s last hope.',
    tags: ['originals', 'trending', 'top10', 'action']
  },
  {
    id: 12,
    title: 'Avatar',
    poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg',
    year: 2009, rating: 'U/A', runtime: '2h 42m', match: 88,
    genres: ['Sci-Fi', 'Action', 'Adventure'],
    director: 'James Cameron',
    cast: ['Sam Worthington', 'Zoe Saldana', 'Sigourney Weaver'],
    desc: 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.',
    tags: ['top10', 'action', 'newrelease']
  },
  {
    id: 13,
    title: 'Avengers: Infinity War',
    poster: 'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/bOGkgRGdhrBYJSLpXaxhXVstddV.jpg',
    year: 2018, rating: 'U/A 13+', runtime: '2h 29m', match: 91,
    genres: ['Action', 'Superhero', 'Sci-Fi'],
    director: 'Anthony & Joe Russo',
    cast: ['Robert Downey Jr.', 'Chris Evans', 'Josh Brolin'],
    desc: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos before his blitz of devastation puts an end to the universe.',
    tags: ['action', 'newrelease']
  },
  {
    id: 14,
    title: 'Spider-Man: No Way Home',
    poster: 'https://image.tmdb.org/t/p/w500/5weKu49pzJCt06OPpjvT80efnQj.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg',
    year: 2021, rating: 'U/A 13+', runtime: '2h 28m', match: 90,
    genres: ['Action', 'Superhero', 'Sci-Fi'],
    director: 'Jon Watts',
    cast: ['Tom Holland', 'Zendaya', 'Benedict Cumberbatch'],
    desc: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help. When a spell goes wrong, dangerous foes from other worlds start to appear.",
    tags: ['action', 'newrelease']
  },
  {
    id: 15,
    title: 'Joker',
    poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1ZqkORlHSlY.jpg',
    year: 2019, rating: 'A', runtime: '2h 2m', match: 92,
    genres: ['Crime', 'Drama', 'Thriller'],
    director: 'Todd Phillips',
    cast: ['Joaquin Phoenix', 'Robert De Niro', 'Zazie Beetz'],
    desc: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime.",
    tags: ['drama', 'action', 'newrelease']
  },
  {
    id: 16,
    title: 'The Batman',
    poster: 'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg',
    year: 2022, rating: 'U/A 13+', runtime: '2h 56m', match: 88,
    genres: ['Action', 'Crime', 'Mystery'],
    director: 'Matt Reeves',
    cast: ['Robert Pattinson', 'Zoë Kravitz', 'Paul Dano'],
    desc: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
    tags: ['action', 'newrelease']
  },
  {
    id: 17,
    title: 'Lord of the Rings',
    poster: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/vRQnzOn4HjIMX4LBq9nHhFXbsSu.jpg',
    year: 2001, rating: 'U/A 13+', runtime: '3h 28m', match: 94,
    genres: ['Fantasy', 'Adventure', 'Action'],
    director: 'Peter Jackson',
    cast: ['Elijah Wood', 'Ian McKellen', 'Viggo Mortensen'],
    desc: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
    tags: ['action', 'drama']
  },
  {
    id: 18,
    title: 'Star Wars: A New Hope',
    poster: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/zqkmTXzjkAgXmEWLRsY4UpTWCeo.jpg',
    year: 1977, rating: 'U', runtime: '2h 5m', match: 86,
    genres: ['Sci-Fi', 'Fantasy', 'Adventure'],
    director: 'George Lucas',
    cast: ['Mark Hamill', 'Harrison Ford', 'Carrie Fisher'],
    desc: "Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee, and two droids to save the galaxy from the Empire's world-destroying battle station.",
    tags: ['action', 'newrelease']
  },
  {
    id: 19,
    title: '12 Angry Men',
    poster: 'https://image.tmdb.org/t/p/w500/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/qqHQsStV6exghCM7zbObuYBiYxw.jpg',
    year: 1957, rating: 'U', runtime: '1h 36m', match: 95,
    genres: ['Drama', 'Crime'],
    director: 'Sidney Lumet',
    cast: ['Henry Fonda', 'Lee J. Cobb', 'Martin Balsam'],
    desc: 'The jury in a New York City murder trial is frustrated by a single member whose skeptical caution forces them to reconsider the evidence before condemning a teenager to death.',
    tags: ['drama']
  },
  {
    id: 20,
    title: 'Avengers: Endgame',
    poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    backdrop: 'https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
    year: 2019, rating: 'U/A 13+', runtime: '3h 1m', match: 93,
    genres: ['Action', 'Superhero', 'Sci-Fi'],
    director: 'Anthony & Joe Russo',
    cast: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo', 'Scarlett Johansson'],
    desc: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers must assemble once more in order to reverse Thanos' actions.",
    tags: ['originals', 'action', 'trending']
  }
];

/* Billboard titles (subset with good backdrops) */
const BILLBOARD_IDS = [1, 4, 11, 3, 5];

/* Row definitions */
const ROWS = [
  { title: 'Continue Watching',   tag: 'trending',   id: 'row-trending',   style: '' },
  { title: 'Top 10 in India Today', tag: 'top10',    id: 'row-top10',      style: 'top10', top10: true },
  { title: 'Netflix Originals',   tag: 'originals',  id: 'row-originals',  style: 'red-title' },
  { title: 'Action & Adventure',  tag: 'action',     id: 'row-action',     style: '' },
  { title: 'Drama',               tag: 'drama',      id: 'row-drama',      style: '' },
  { title: 'New Releases',        tag: 'newrelease', id: 'row-new',        style: '' },
];

/* My List (localStorage) */
let myList = JSON.parse(localStorage.getItem('nfx_mylist') || '[]');
function saveList() { localStorage.setItem('nfx_mylist', JSON.stringify(myList)); }
function isInList(id) { return myList.includes(id); }
function toggleList(id) {
  if (isInList(id)) { myList = myList.filter(x => x !== id); }
  else { myList.push(id); }
  saveList();
}

/* ─── HELPERS ───────────────────────────────────────────── */
function getMovie(id) { return MOVIES.find(m => m.id === id); }
function moviesByTag(tag) { return MOVIES.filter(m => m.tags.includes(tag)); }

function playIcon() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z"/></svg>`;
}
function plusIcon(wh = 16) {
  return `<svg width="${wh}" height="${wh}" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`;
}
function likeIcon(wh = 16) {
  return `<svg width="${wh}" height="${wh}" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>`;
}
function downIcon(wh = 16) {
  return `<svg width="${wh}" height="${wh}" viewBox="0 0 24 24" fill="currentColor"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg>`;
}
function checkIcon(wh = 16) {
  return `<svg width="${wh}" height="${wh}" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;
}

function buildHoverCard(movie) {
  const added = isInList(movie.id);
  return `
    <div class="hover-card">
      <div class="hover-preview"><img src="${movie.poster}" alt="${movie.title}" loading="lazy"/></div>
      <div class="hover-body">
        <div class="hover-actions">
          <button class="hc-btn hc-play" title="Play">${playIcon()}</button>
          <button class="hc-btn hc-add ${added ? 'added' : ''}" data-id="${movie.id}" title="${added ? 'Remove' : 'Add to My List'}">${added ? checkIcon() : plusIcon()}</button>
          <button class="hc-btn hc-like" title="Like">${likeIcon()}</button>
          <button class="hc-btn hc-info" data-id="${movie.id}" title="More Info">${downIcon()}</button>
        </div>
        <div class="hover-meta">
          <span class="hm-match">${movie.match}% Match</span>
          <span class="hm-rating">${movie.rating}</span>
          <span>${movie.runtime}</span>
        </div>
        <div class="hover-genres">
          ${movie.genres.map(g => `<span class="hover-genre-tag">${g}</span>`).join('')}
        </div>
      </div>
    </div>`;
}

function buildMovieCard(movie, isLarge = false, top10Num = null) {
  const cls = isLarge ? 'movie-card large' : 'movie-card';
  if (top10Num !== null) {
    return `
      <div class="${cls} top10-wrap" data-id="${movie.id}">
        <span class="top10-num">${top10Num}</span>
        <img src="${movie.poster}" alt="${movie.title}" loading="lazy"/>
        ${buildHoverCard(movie)}
      </div>`;
  }
  return `
    <div class="${cls}" data-id="${movie.id}">
      <img src="${movie.poster}" alt="${movie.title}" loading="lazy"/>
      ${buildHoverCard(movie)}
    </div>`;
}

/* ─── PAGE DETECTION ────────────────────────────────────── */
const page = document.body.dataset.page || '';

/* ============================================================
   LANDING PAGE
   ============================================================ */
if (page === 'landing') {

  /* FAQ accordion */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
      btn.setAttribute('aria-expanded', !open);
    });
  });

  /* Scroll reveal */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
}

/* ============================================================
   LOGIN PAGE
   ============================================================ */
if (page === 'login') {
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      window.location.href = 'profiles.html';
    });
  }
}

/* ============================================================
   PROFILES PAGE
   ============================================================ */
if (page === 'profiles') {
  document.querySelectorAll('.profile-item').forEach(item => {
    item.addEventListener('click', () => {
      const name = item.dataset.name || 'User';
      localStorage.setItem('nfx_profile', name);
      window.location.href = 'browse.html';
    });
  });
}

/* ============================================================
   BROWSE PAGE
   ============================================================ */
if (page === 'browse') {

  /* ── Render Rows ── */
  const rowsContainer = document.getElementById('rowsContainer');
  if (rowsContainer) {
    rowsContainer.innerHTML = ROWS.map(row => {
      const movies = moviesByTag(row.tag);
      const cards = movies.map((m, i) => {
        const isLarge = row.style === 'red-title' || row.tag === 'trending';
        return buildMovieCard(m, isLarge, row.top10 ? i + 1 : null);
      }).join('');

      const titleStyle = row.style === 'red-title' ? ' style="color:#e50914"' : '';
      const seeAll = row.top10
        ? `<span class="row-see-all top10-badge">TOP 10</span>`
        : `<span class="row-see-all">Explore All ›</span>`;

      return `
        <div class="content-row">
          <div class="row-header">
            <h2 class="row-title"${titleStyle}>${row.title}</h2>
            ${seeAll}
          </div>
          <div class="slider-wrapper">
            <button class="slider-arrow left" aria-label="Slide left">
              <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div class="row-slider" id="${row.id}">${cards}</div>
            <button class="slider-arrow right" aria-label="Slide right">
              <svg class="arrow-icon" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>`;
    }).join('');
  }

  /* ── Billboard ── */
  let billIdx = 0;
  const billMovies = BILLBOARD_IDS.map(id => getMovie(id)).filter(Boolean);
  const billboard = document.getElementById('billboard');
  const bTitle = document.getElementById('billboardTitle');
  const bDesc = document.getElementById('billboardDesc');
  const bMatch = document.getElementById('billboardMatch');
  const bBadge1 = document.getElementById('billboardBadge1');
  const bBadge2 = document.getElementById('billboardBadge2');
  const bBadge3 = document.getElementById('billboardBadge3');
  const bMoreInfo = document.getElementById('billboardMoreInfo');
  const bIndicators = document.getElementById('billboardIndicators');

  function setBillboard(idx) {
    const m = billMovies[idx];
    if (!m || !billboard) return;
    billboard.style.backgroundImage = `url('${m.backdrop}')`;
    if (bTitle) bTitle.textContent = m.title;
    if (bDesc) bDesc.textContent = m.desc;
    if (bMatch) bMatch.textContent = `${m.match}% Match`;
    if (bBadge1) bBadge1.textContent = m.year;
    if (bBadge2) bBadge2.textContent = m.rating;
    if (bBadge3) bBadge3.textContent = m.runtime;
    if (bMoreInfo) bMoreInfo.dataset.id = m.id;
    // indicators
    if (bIndicators) {
      bIndicators.innerHTML = billMovies.map((_, i) =>
        `<div class="billboard-dot ${i === idx ? 'active' : ''}" data-idx="${i}"></div>`
      ).join('');
      bIndicators.querySelectorAll('.billboard-dot').forEach(dot => {
        dot.addEventListener('click', () => { billIdx = +dot.dataset.idx; setBillboard(billIdx); resetTimer(); });
      });
    }
  }

  let billTimer;
  function resetTimer() {
    clearInterval(billTimer);
    billTimer = setInterval(() => { billIdx = (billIdx + 1) % billMovies.length; setBillboard(billIdx); }, 7000);
  }
  setBillboard(0);
  resetTimer();

  /* ── Sliders ── */
  function initSliders() {
    document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
      const slider = wrapper.querySelector('.row-slider');
      const leftBtn = wrapper.querySelector('.slider-arrow.left');
      const rightBtn = wrapper.querySelector('.slider-arrow.right');
      if (!slider) return;
      const scrollAmt = () => slider.clientWidth * 0.85;
      leftBtn?.addEventListener('click', () => slider.scrollBy({ left: -scrollAmt(), behavior: 'smooth' }));
      rightBtn?.addEventListener('click', () => slider.scrollBy({ left: scrollAmt(), behavior: 'smooth' }));
    });
  }
  initSliders();

  /* ── Modal ── */
  const modal = document.getElementById('movieModal');
  const modalClose = document.getElementById('modalClose');
  const modalHeroImg = document.getElementById('modalHeroImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalDirector = document.getElementById('modalDirector');
  const modalYear = document.getElementById('modalYear');
  const modalRating = document.getElementById('modalRating');
  const modalCast = document.getElementById('modalCast');
  const modalGenres = document.getElementById('modalGenres');
  const modalSimilar = document.getElementById('modalSimilar');
  const modalAddBtn = document.getElementById('modalAddBtn');
  let currentModalMovie = null;

  function openModal(id) {
    const m = getMovie(+id);
    if (!m || !modal) return;
    currentModalMovie = m;
    modalHeroImg.src = m.backdrop || m.poster;
    modalTitle.textContent = m.title;
    modalDesc.textContent = m.desc;
    modalDirector.textContent = m.director;
    modalYear.textContent = m.year;
    modalRating.textContent = m.rating;
    modalCast.innerHTML = m.cast.map(c => `<span class="modal-tag">${c}</span>`).join('');
    modalGenres.innerHTML = m.genres.map(g => `<span class="modal-tag">${g}</span>`).join('');
    // similar: same first genre
    const similar = MOVIES.filter(x => x.id !== m.id && x.genres.some(g => m.genres.includes(g))).slice(0, 6);
    modalSimilar.innerHTML = similar.map(s => `
      <div class="modal-similar-card" data-id="${s.id}">
        <img src="${s.poster}" alt="${s.title}" loading="lazy"/>
        <div class="modal-similar-card-info"><p>${s.title} (${s.year})</p></div>
      </div>`).join('');
    updateModalAddBtn();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    // similar card clicks
    modalSimilar.querySelectorAll('.modal-similar-card').forEach(c => {
      c.addEventListener('click', () => openModal(+c.dataset.id));
    });
  }

  function updateModalAddBtn() {
    if (!currentModalMovie || !modalAddBtn) return;
    const inList = isInList(currentModalMovie.id);
    modalAddBtn.innerHTML = `${inList ? checkIcon(20) : plusIcon(20)} ${inList ? 'In My List' : 'My List'}`;
  }

  modalAddBtn?.addEventListener('click', () => {
    if (!currentModalMovie) return;
    toggleList(currentModalMovie.id);
    updateModalAddBtn();
    refreshAddButtons();
  });

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    currentModalMovie = null;
  }
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* Modal from billboard */
  bMoreInfo?.addEventListener('click', () => openModal(+bMoreInfo.dataset.id));

  /* ── Card interactions (delegated) ── */
  function refreshAddButtons() {
    document.querySelectorAll('.hc-add').forEach(btn => {
      const id = +btn.dataset.id;
      const added = isInList(id);
      btn.classList.toggle('added', added);
      btn.innerHTML = added ? checkIcon() : plusIcon();
      btn.title = added ? 'Remove from My List' : 'Add to My List';
    });
  }

  document.addEventListener('click', e => {
    const addBtn = e.target.closest('.hc-add');
    if (addBtn) {
      e.stopPropagation();
      const id = +addBtn.dataset.id;
      toggleList(id);
      refreshAddButtons();
      return;
    }
    const infoBtn = e.target.closest('.hc-info');
    if (infoBtn) {
      e.stopPropagation();
      openModal(+infoBtn.dataset.id);
      return;
    }
    const card = e.target.closest('.movie-card, .top10-wrap');
    if (card && !e.target.closest('.hc-btn')) {
      openModal(+(card.dataset.id));
    }
  });

  /* ── Search ── */
  const navSearch = document.getElementById('navSearch');
  const searchToggle = document.getElementById('searchToggle');
  const searchInput = document.getElementById('searchInput');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchGrid = document.getElementById('searchGrid');
  const searchLabel = document.getElementById('searchResultsLabel');
  const searchNoResults = document.getElementById('searchNoResults');

  searchToggle?.addEventListener('click', () => {
    navSearch?.classList.toggle('open');
    if (navSearch?.classList.contains('open')) searchInput?.focus();
    else { searchInput.value = ''; closeSearch(); }
  });

  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) { closeSearch(); return; }
    const results = MOVIES.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.genres.some(g => g.toLowerCase().includes(q))
    );
    renderSearch(q, results);
  });

  function renderSearch(q, results) {
    if (!searchOverlay) return;
    searchOverlay.classList.add('open');
    if (searchLabel) searchLabel.innerHTML = `Results for <span>"${q}"</span>`;
    if (searchNoResults) searchNoResults.style.display = results.length ? 'none' : 'block';
    if (searchGrid) {
      searchGrid.innerHTML = results.map((m, i) => `
        <div class="search-card" data-id="${m.id}" style="animation-delay:${i * 0.04}s">
          <img src="${m.poster}" alt="${m.title}" loading="lazy"/>
        </div>`).join('');
      searchGrid.querySelectorAll('.search-card').forEach(c => {
        c.addEventListener('click', () => openModal(+c.dataset.id));
      });
    }
  }

  function closeSearch() {
    searchOverlay?.classList.remove('open');
    if (searchGrid) searchGrid.innerHTML = '';
  }

  /* ── Navbar scroll ── */
  const browseNav = document.getElementById('browseNav');
  window.addEventListener('scroll', () => {
    browseNav?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* ── Profile dropdown ── */
  const navProfile = document.getElementById('navProfile');
  document.getElementById('profileToggle')?.addEventListener('click', e => {
    e.stopPropagation();
    navProfile?.classList.toggle('open');
  });
  document.addEventListener('click', () => navProfile?.classList.remove('open'));

  /* Profile name from localStorage */
  const profileEl = document.getElementById('profileInitial');
  const name = localStorage.getItem('nfx_profile') || 'Nishant';
  if (profileEl) profileEl.textContent = name.charAt(0).toUpperCase();
  const dropdownName = document.getElementById('profileDropdownName');
  if (dropdownName) dropdownName.textContent = name;

  /* Sign out */
  document.getElementById('signOutBtn')?.addEventListener('click', () => {
    localStorage.removeItem('nfx_profile');
    window.location.href = 'login.html';
  });

  /* ── Nav links active ── */
  document.querySelectorAll('.browse-nav-links a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      document.querySelectorAll('.browse-nav-links a').forEach(x => x.classList.remove('active'));
      a.classList.add('active');
    });
  });

  /* Initial add button state */
  refreshAddButtons();
}
