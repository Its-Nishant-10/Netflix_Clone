# Notflux

A responsive front-end streaming UI inspired by Netflix — built entirely with HTML, CSS, and vanilla JavaScript.

> **Note**: This is a **learning-based project** created for educational purposes. Non-commercial exercise to understand web development concepts, responsive design, and CSS layout techniques.

## 🚀 Features

- **Landing Page**: Hero section with FAQ accordion and feature highlights.
- **Login Page**: Custom sign-in form (uses `contenteditable` divs to block password managers).
- **Browse Page**:
  - **Hero Billboard**: Auto-rotating featured content with backdrop and metadata.
  - **Content Rows**: Horizontally scrollable movie cards (Trending, Top 10, Notflux Originals, etc.).
  - **Hover Cards**: Expanded preview card on movie hover with quick-action buttons.
  - **Movie Modal**: Full detail modal with cast, genres, and similar titles.
  - **Search Overlay**: Live search across all titles.
  - **Responsive Design**: Optimised for mobile devices (screens < 768px).
- **Profiles Page**: Profile selector screen with animated avatars.

## 📂 Project Structure

| File            | Description                                        |
| --------------- | -------------------------------------------------- |
| `index.html`    | Landing page                                       |
| `login.html`    | Sign-in page                                       |
| `profiles.html` | Profile selection screen                           |
| `browse.html`   | Main browse/dashboard page                         |
| `style.css`     | All styles (variables, components, responsive)     |
| `script.js`     | All JavaScript (TMDB API, UI logic, search, modal) |
| `bg.jpg`        | Hero background image                              |

## 🛠️ Technologies Used

- **HTML5**: Semantic structure and layout.
- **CSS3**: Custom properties, Flexbox, Grid, animations, and media queries.
- **JavaScript (ES6+)**: TMDB API integration, DOM manipulation, scroll effects.

## 📱 Responsive Design

- Simplified navigation on mobile.
- Adjusted billboard sizing and font scales.
- Touch-friendly horizontally scrollable movie rows.

## 🔧 Setup

1. Clone or download the repository.
2. Open `index.html` in your browser.
3. Use any email + password to sign in (no real auth — it's a UI demo).

## 📝 Credits

- **Movie Data & Images**: [TMDB](https://www.themoviedb.org/) public API.
- **Design Inspiration**: Netflix.
- **Built by**: Nishant Nahar.
