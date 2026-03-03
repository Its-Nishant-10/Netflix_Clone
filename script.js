/**
 * Netflix Clone - Premium Portfolio JavaScript
 * Features: FAQ, Login validation, Browse nav, Row scrolling,
 *           Hover cards, Movie modal, My List (localStorage),
 *           Search overlay, Toast notifications, Back-to-top,
 *           Billboard auto-rotation, Continue Watching row,
 *           Profile persistence, Keyboard shortcuts
 */

/* ============================================================
   DATA - Movie database
   ============================================================ */
const MOVIES = {
    0: {
        title: 'The Witcher', year: '2019–2023', rating: '97% Match · TV-MA',
        img: 'https://image.tmdb.org/t/p/original/b0WmHGc8LHTdGCpceghAIsyYF3a.jpg',
        poster: 'https://image.tmdb.org/t/p/w500/7VS3sRdkFt9F3sHeMUqR7MgEnRz.jpg',
        desc: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.',
        director: 'Lauren Schmidt Hissrich', cast: 'Henry Cavill, Freya Allan, Anya Chalotra, Joey Batey',
        genres: 'Fantasy · Action · Drama',
        similar: [
            { title: 'Stranger Things', img: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg' },
            { title: 'The Lord of the Rings', img: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' },
            { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
        ]
    },
    1: {
        title: 'The Shawshank Redemption', year: '1994', rating: '98% Match · U/A 13+',
        img: 'https://image.tmdb.org/t/p/w780/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
        poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
        desc: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
        director: 'Frank Darabont', cast: 'Tim Robbins, Morgan Freeman, Bob Gunton, William Sadler',
        genres: 'Drama · Crime',
        similar: [
            { title: 'The Godfather', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
            { title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
            { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
        ]
    },
    2: {
        title: 'The Godfather', year: '1972', rating: '96% Match · U/A 16+',
        img: 'https://image.tmdb.org/t/p/w780/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
        poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
        desc: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.',
        director: 'Francis Ford Coppola', cast: 'Marlon Brando, Al Pacino, James Caan, Diane Keaton',
        genres: 'Crime · Drama',
        similar: [
            { title: 'The Shawshank Redemption', img: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
            { title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
            { title: 'Fight Club', img: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' },
        ]
    },
    3: {
        title: 'The Lord of the Rings', year: '2001', rating: '94% Match · U/A 13+',
        img: 'https://image.tmdb.org/t/p/w780/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
        poster: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg',
        desc: 'A meek Hobbit and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth.',
        director: 'Peter Jackson', cast: 'Elijah Wood, Ian McKellen, Viggo Mortensen, Orlando Bloom',
        genres: 'Fantasy · Adventure · Drama',
        similar: [
            { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' },
            { title: 'Star Wars', img: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' },
            { title: 'Avatar', img: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg' },
        ]
    },
    4: {
        title: 'Inception', year: '2010', rating: '97% Match · U/A 13+',
        img: 'https://image.tmdb.org/t/p/w780/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
        poster: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg',
        desc: 'A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        director: 'Christopher Nolan', cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page, Tom Hardy',
        genres: 'Sci-Fi · Thriller · Action',
        similar: [
            { title: 'Interstellar', img: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' },
            { title: 'The Dark Knight', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
            { title: 'The Shawshank Redemption', img: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' },
        ]
    },
    5: { title: '12 Angry Men', year: '1957', rating: '95% Match · U', img: 'https://image.tmdb.org/t/p/w780/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg', poster: 'https://image.tmdb.org/t/p/w500/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg', desc: 'A jury holdout attempts to prevent a miscarriage of justice by forcing his colleagues to reconsider the evidence.', director: 'Sidney Lumet', cast: 'Henry Fonda, Lee J. Cobb, Martin Balsam', genres: 'Drama · Crime', similar: [{ title: 'The Shawshank Redemption', img: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg' }, { title: 'The Godfather', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' }, { title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' }] },
    6: { title: 'Pulp Fiction', year: '1994', rating: '95% Match · A', img: 'https://image.tmdb.org/t/p/w780/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg', desc: 'The lives of two mob hitmen, a boxer, and a pair of bandits intertwine in four tales of violence and redemption.', director: 'Quentin Tarantino', cast: 'John Travolta, Uma Thurman, Samuel L. Jackson', genres: 'Crime · Thriller', similar: [{ title: 'Fight Club', img: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' }, { title: 'The Godfather', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' }, { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }] },
    7: { title: 'Fight Club', year: '1999', rating: '92% Match · A', img: 'https://image.tmdb.org/t/p/w780/hZkgoQYus5vegHoetLkCJzb17zJ.jpg', poster: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg', desc: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club.', director: 'David Fincher', cast: 'Brad Pitt, Edward Norton, Helena Bonham Carter', genres: 'Drama · Thriller', similar: [{ title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' }, { title: 'The Godfather', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' }, { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }] },
    8: { title: 'The Last of Us', year: '2023', rating: '99% Match · A', img: 'https://image.tmdb.org/t/p/w780/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg', poster: 'https://image.tmdb.org/t/p/w500/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg', desc: 'A hardened survivor and a teenager traverse a post-pandemic world, forging an unlikely bond.', director: 'Craig Mazin', cast: 'Pedro Pascal, Bella Ramsey, Gabriel Luna', genres: 'Horror · Action · Drama', similar: [{ title: 'Stranger Things', img: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg' }, { title: 'The Witcher', img: 'https://image.tmdb.org/t/p/w500/7VS3sRdkFt9F3sHeMUqR7MgEnRz.jpg' }, { title: 'Fight Club', img: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' }] },
    9: { title: 'Avatar', year: '2009', rating: '88% Match · U/A', img: 'https://image.tmdb.org/t/p/w780/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', poster: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg', desc: 'A paraplegic marine is dispatched to the moon Pandora on a unique mission but becomes torn between following orders and protecting the world he feels is his home.', director: 'James Cameron', cast: 'Sam Worthington, Zoe Saldana, Sigourney Weaver', genres: 'Sci-Fi · Action · Adventure', similar: [{ title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }, { title: 'The Lord of the Rings', img: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' }, { title: 'Star Wars', img: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' }] },
    10: { title: 'Avengers: Infinity War', year: '2018', rating: '91% Match · U/A 13+', img: 'https://image.tmdb.org/t/p/w780/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', poster: 'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg', desc: 'The Avengers and their allies must be willing to sacrifice all in an attempt to defeat the powerful Thanos.', director: 'Anthony & Joe Russo', cast: 'Robert Downey Jr., Chris Evans, Josh Brolin', genres: 'Action · Superhero · Sci-Fi', similar: [{ title: 'Avengers: Endgame', img: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg' }, { title: 'Spider-Man', img: 'https://image.tmdb.org/t/p/w500/5weKu49pzJCt06OPpjvT80efnQj.jpg' }, { title: 'Avatar', img: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg' }] },
    11: { title: 'Stranger Things', year: '2016–2025', rating: '96% Match · U/A 16+', img: 'https://image.tmdb.org/t/p/w780/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', poster: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', desc: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.', director: 'The Duffer Brothers', cast: 'Millie Bobby Brown, Finn Wolfhard, Winona Ryder', genres: 'Sci-Fi · Horror · Drama', similar: [{ title: 'The Last of Us', img: 'https://image.tmdb.org/t/p/w500/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg' }, { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }, { title: 'The Witcher', img: 'https://image.tmdb.org/t/p/w500/7VS3sRdkFt9F3sHeMUqR7MgEnRz.jpg' }] },
    12: { title: 'Wednesday', year: '2022', rating: '94% Match · U/A 16+', img: 'https://image.tmdb.org/t/p/w780/56v2KjBlU4XaOv9rVYEQypROD7P.jpg', poster: 'https://image.tmdb.org/t/p/w500/56v2KjBlU4XaOv9rVYEQypROD7P.jpg', desc: "Wednesday Addams navigates her years as a student at Nevermore Academy, attempting to master her psychic powers.", director: 'Tim Burton', cast: 'Jenna Ortega, Gwendoline Christie, Christina Ricci', genres: 'Mystery · Comedy · Horror', similar: [{ title: 'Stranger Things', img: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg' }, { title: 'The Last of Us', img: 'https://image.tmdb.org/t/p/w500/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg' }, { title: 'The Witcher', img: 'https://image.tmdb.org/t/p/w500/7VS3sRdkFt9F3sHeMUqR7MgEnRz.jpg' }] },
    13: { title: 'Money Heist', year: '2017–2021', rating: '97% Match · A', img: 'https://image.tmdb.org/t/p/w780/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg', poster: 'https://image.tmdb.org/t/p/w500/gFZriCkpJYsApPZEF3jhxL4yLzG.jpg', desc: 'A criminal mastermind recruits eight thieves with unique skills for a heist on the Royal Mint of Spain.', director: 'Álex Pina', cast: 'Álvaro Morte, Itziar Ituño, Pedro Alonso, Úrsula Corberó', genres: 'Crime · Drama · Thriller', similar: [{ title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' }, { title: 'Fight Club', img: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' }, { title: 'The Godfather', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' }] },
    14: { title: 'Avengers: Endgame', year: '2019', rating: '93% Match · U/A 13+', img: 'https://image.tmdb.org/t/p/w780/or06FN3Dka5tukK1e9sl16pB3iy.jpg', poster: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg', desc: 'The Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.', director: 'Anthony & Joe Russo', cast: 'Robert Downey Jr., Chris Evans, Mark Ruffalo', genres: 'Action · Superhero · Drama', similar: [{ title: 'Avengers: Infinity War', img: 'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg' }, { title: 'Spider-Man', img: 'https://image.tmdb.org/t/p/w500/5weKu49pzJCt06OPpjvT80efnQj.jpg' }, { title: 'Avatar', img: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg' }] },
    15: { title: 'Spider-Man: No Way Home', year: '2021', rating: '90% Match · U/A 13+', img: 'https://image.tmdb.org/t/p/w780/5weKu49pzJCt06OPpjvT80efnQj.jpg', poster: 'https://image.tmdb.org/t/p/w500/5weKu49pzJCt06OPpjvT80efnQj.jpg', desc: 'Peter Parker seeks the help of Doctor Strange to forget his secret identity, but things go wrong.', director: 'Jon Watts', cast: 'Tom Holland, Zendaya, Benedict Cumberbatch', genres: 'Action · Superhero · Fantasy', similar: [{ title: 'Avengers: Endgame', img: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg' }, { title: 'Avengers: Infinity War', img: 'https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg' }, { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }] },
    16: { title: 'Star Wars', year: '1977', rating: '86% Match · U', img: 'https://image.tmdb.org/t/p/w780/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg', poster: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg', desc: 'Luke Skywalker joins forces with a Jedi, a Han Solo, and two droids to liberate the galaxy.', director: 'George Lucas', cast: 'Mark Hamill, Harrison Ford, Carrie Fisher', genres: 'Sci-Fi · Fantasy · Adventure', similar: [{ title: 'Avatar', img: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg' }, { title: 'The Lord of the Rings', img: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg' }, { title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }] },
    17: { title: 'The Batman', year: '2022', rating: '88% Match · U/A 13+', img: 'https://image.tmdb.org/t/p/w780/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg', poster: 'https://image.tmdb.org/t/p/w500/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg', desc: 'When the Riddler begins terrorizing Gotham, Batman must investigate his vast criminal world.', director: 'Matt Reeves', cast: 'Robert Pattinson, Zoë Kravitz, Paul Dano', genres: 'Action · Crime · Drama', similar: [{ title: 'The Dark Knight', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' }, { title: 'Joker', img: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg' }, { title: 'Avengers: Endgame', img: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg' }] },
    18: { title: 'Joker', year: '2019', rating: '92% Match · A', img: 'https://image.tmdb.org/t/p/w780/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', poster: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg', desc: "In Gotham City, mentally troubled comedian Arthur Fleck is disregarded by society and becomes the Joker.", director: 'Todd Phillips', cast: 'Joaquin Phoenix, Robert De Niro, Zazie Beetz', genres: 'Crime · Drama · Thriller', similar: [{ title: 'Fight Club', img: 'https://image.tmdb.org/t/p/w500/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' }, { title: 'The Dark Knight', img: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' }, { title: 'Pulp Fiction', img: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' }] },
    19: { title: 'Interstellar', year: '2014', rating: '95% Match · U', img: 'https://image.tmdb.org/t/p/w780/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg', poster: 'https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg', desc: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', director: 'Christopher Nolan', cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain', genres: 'Sci-Fi · Adventure · Drama', similar: [{ title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }, { title: 'Avatar', img: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg' }, { title: 'Star Wars', img: 'https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' }] },
    20: { title: 'The Dark Knight', year: '2008', rating: '98% Match · U/A 13+', img: 'https://image.tmdb.org/t/p/w780/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', desc: 'Batman battles the chaos unleashed by the Joker, a criminal mastermind who wants to plunge Gotham City into anarchy.', director: 'Christopher Nolan', cast: 'Christian Bale, Heath Ledger, Aaron Eckhart', genres: 'Action · Crime · Drama', similar: [{ title: 'Inception', img: 'https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg' }, { title: 'Joker', img: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg' }, { title: 'The Batman', img: 'https://image.tmdb.org/t/p/w500/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg' }] },
};

/* Searchable flat array */
const ALL_MOVIES_LIST = Object.entries(MOVIES).map(([id, m]) => ({ id: Number(id), ...m }));

/* ============================================================
   BILLBOARD DATA (for auto-rotation)
   ============================================================ */
const BILLBOARD_DATA = [
    {
        id: 0,
        bg: 'https://image.tmdb.org/t/p/original/b0WmHGc8LHTdGCpceghAIsyYF3a.jpg',
        logo: 'https://pngimg.com/uploads/witcher/witcher_PNG24.png',
        title: 'The Witcher',
        match: '97', badge1: '2023', badge2: 'TV-MA', badge3: '3 Seasons',
        desc: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.',
        age: '18+'
    },
    {
        id: 11,
        bg: 'https://image.tmdb.org/t/p/original/rcA35mODEqa6sPak5KMbRHbRSJF.jpg',
        logo: null,
        title: 'Stranger Things',
        match: '96', badge1: '2024', badge2: 'U/A 16+', badge3: '5 Seasons',
        desc: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
        age: '16+'
    },
    {
        id: 4,
        bg: 'https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
        logo: null,
        title: 'Inception',
        match: '97', badge1: '2010', badge2: 'U/A 13+', badge3: '2h 28m',
        desc: 'A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea into the mind of a C.E.O.',
        age: '13+'
    },
    {
        id: 20,
        bg: 'https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CejMvMMs.jpg',
        logo: null,
        title: 'The Dark Knight',
        match: '98', badge1: '2008', badge2: 'U/A 13+', badge3: '2h 32m',
        desc: 'Batman battles the chaos unleashed by the Joker, a criminal mastermind who wants to plunge Gotham City into anarchy.',
        age: '13+'
    }
];

/* ============================================================
   MY LIST - localStorage
   ============================================================ */
function getMyList() {
    try { return JSON.parse(localStorage.getItem('nf_mylist') || '[]'); } catch { return []; }
}
function saveMyList(list) { localStorage.setItem('nf_mylist', JSON.stringify(list)); }
function isInMyList(id) { return getMyList().includes(String(id)); }
function toggleMyList(id) {
    const list = getMyList();
    const sid = String(id);
    const idx = list.indexOf(sid);
    if (idx === -1) { list.push(sid); } else { list.splice(idx, 1); }
    saveMyList(list);
    return idx === -1;
}

/* ============================================================
   CONTINUE WATCHING - localStorage
   ============================================================ */
function getContinueWatching() {
    try { return JSON.parse(localStorage.getItem('nf_continue') || 'null'); }
    catch { return null; }
}
function initContinueWatching() {
    let data = getContinueWatching();
    // Seed with random progress if first visit
    if (!data) {
        data = [
            { id: 4, progress: 62 },
            { id: 1, progress: 38 },
            { id: 11, progress: 85 },
            { id: 20, progress: 20 },
        ];
        localStorage.setItem('nf_continue', JSON.stringify(data));
    }
    const row = document.getElementById('continueRow');
    if (!row) return;
    row.innerHTML = '';
    data.forEach(item => {
        const m = MOVIES[item.id];
        if (!m) return;
        const card = document.createElement('div');
        card.className = 'movie-card large';
        card.dataset.movie = item.id;
        card.innerHTML = `
      <img src="${m.poster}" alt="${m.title}" loading="lazy" />
      <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${item.progress}%"></div></div>
      <div class="hover-card">
        <div class="hover-preview"><img src="${m.poster}" alt=""/></div>
        <div class="hover-body">
          <div class="hover-actions">
            <button class="hc-btn hc-play" title="Continue watching"><svg width="16" height="16" viewBox="0 0 24 24" fill="black"><path d="M8 5v14l11-7z"/></svg></button>
            <button class="hc-btn hc-add" data-id="${item.id}" title="My List"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg></button>
            <button class="hc-btn hc-like" title="Like"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg></button>
            <button class="hc-btn hc-info" data-movie="${item.id}" title="More Info"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"/></svg></button>
          </div>
          <div class="hover-meta"><span class="hm-match">${m.rating.split('·')[0].trim()}</span><span style="color:#46d369;font-size:.78rem;">${item.progress}% watched</span></div>
          <div class="hover-genres">${m.genres.split('·').map(g => `<span class="hover-genre-tag">${g.trim()}</span>`).join('')}</div>
        </div>
      </div>
    `;
        row.appendChild(card);
    });
    // Rebind My List & modal buttons
    initMyListButtons();
    document.querySelectorAll('.hc-info[data-movie]').forEach(btn => {
        btn.addEventListener('click', e => { e.stopPropagation(); openModal(Number(btn.dataset.movie)); });
    });
    document.querySelectorAll('.movie-card[data-movie]').forEach(card => {
        card.addEventListener('click', e => { if (!e.target.closest('button')) openModal(Number(card.dataset.movie)); });
    });
}

/* ============================================================
   TOAST NOTIFICATIONS
   ============================================================ */
function showToast(message, type = 'success') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="toast-dot ${type === 'remove' ? 'red' : ''}"></span>${message}`;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('fadeout'); setTimeout(() => toast.remove(), 400); }, 2800);
}

/* ============================================================
   BACK TO TOP
   ============================================================ */
function initBackToTop() {
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>`;
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initFAQ() {
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');
            document.querySelectorAll('.faq-item.open').forEach(el => { el.classList.remove('open'); el.querySelector('.faq-question').setAttribute('aria-expanded', 'false'); });
            if (!isOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
        });
    });
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

/* ============================================================
   LANDING PAGE CTA
   ============================================================ */
function initLandingCTA() {
    function validate(emailInput, errorEl, redirectTarget) {
        if (!emailInput) return;
        emailInput.addEventListener('input', () => {
            emailInput.classList.remove('error');
            if (errorEl) errorEl.classList.remove('visible');
        });
        emailInput.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
        function submit() {
            const val = emailInput.value.trim();
            const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
            if (!ok) {
                emailInput.classList.add('error');
                if (errorEl) errorEl.classList.add('visible');
                emailInput.focus(); return;
            }
            window.location.href = (redirectTarget || 'login.html') + '?email=' + encodeURIComponent(val);
        }
        return submit;
    }
    const heroSubmit = validate(document.getElementById('heroEmail'), document.getElementById('heroEmailError'));
    document.getElementById('heroGetStarted')?.addEventListener('click', () => heroSubmit && heroSubmit());
    const faqEmail = document.getElementById('faqEmail');
    const faqSubmit = validate(faqEmail, null);
    document.getElementById('faqGetStarted')?.addEventListener('click', () => {
        if (!faqEmail) return;
        const val = faqEmail.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { faqEmail.style.borderColor = '#e50914'; faqEmail.focus(); return; }
        window.location.href = 'login.html?email=' + encodeURIComponent(val);
    });
}

/* ============================================================
   LOGIN FORM
   ============================================================ */
function initLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    const emailParam = params.get('email');
    const emailInput = document.getElementById('loginEmail');
    if (emailParam && emailInput) emailInput.value = emailParam;

    const pwdInput = document.getElementById('loginPassword');
    const pwdToggle = document.getElementById('pwdToggle');
    if (pwdToggle && pwdInput) {
        pwdToggle.addEventListener('click', () => {
            const show = pwdInput.type === 'password';
            pwdInput.type = show ? 'text' : 'password';
            pwdToggle.textContent = show ? 'HIDE' : 'SHOW';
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
        const passEl = document.getElementById('loginPassword');
        const passFb = document.getElementById('passwordFeedback');
        let valid = true;
        if (!emailEl.value.trim()) { showFeedback(emailEl, emailFb, 'Please enter your email or phone number.', true); valid = false; }
        else { showFeedback(emailEl, emailFb, '', false); }
        if (!passEl.value.trim() || passEl.value.length < 4) { showFeedback(passEl, passFb, 'Your password must contain between 4 and 60 characters.', true); valid = false; }
        else { showFeedback(passEl, passFb, '', false); }
        if (valid) {
            const btn = form.querySelector('.login-btn');
            btn.textContent = 'Signing in…';
            btn.disabled = true;
            setTimeout(() => { window.location.href = 'profiles.html'; }, 800);
        }
    });
}

/* ============================================================
   BROWSE NAV
   ============================================================ */
function initBrowseNav() {
    const nav = document.getElementById('browseNav');
    if (!nav) return;
    window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 60); }, { passive: true });
}

/* ============================================================
   SEARCH OVERLAY
   ============================================================ */
function initSearch() {
    const navSearch = document.getElementById('navSearch');
    const searchBtn = document.getElementById('searchToggle');
    const searchInput = document.getElementById('searchInput');
    const overlay = document.getElementById('searchOverlay');
    const resultsGrid = document.getElementById('searchGrid');
    const resultsLabel = document.getElementById('searchResultsLabel');
    const noResults = document.getElementById('searchNoResults');
    if (!navSearch || !searchBtn) return;

    let debounceTimer;

    function performSearch(query) {
        if (!overlay) return;
        query = query.trim().toLowerCase();
        if (!query) { overlay.classList.remove('open'); return; }
        overlay.classList.add('open');
        const results = ALL_MOVIES_LIST.filter(m =>
            m.title.toLowerCase().includes(query) ||
            (m.genres && m.genres.toLowerCase().includes(query)) ||
            (m.cast && m.cast.toLowerCase().includes(query))
        );
        if (resultsLabel) resultsLabel.innerHTML = `Results for <span>"${query}"</span>`;
        if (results.length === 0) {
            if (resultsGrid) resultsGrid.innerHTML = '';
            if (noResults) noResults.style.display = 'block';
            return;
        }
        if (noResults) noResults.style.display = 'none';
        if (resultsGrid) {
            resultsGrid.innerHTML = results.map(m => `
        <div class="search-result-card" onclick="openModal(${m.id})" title="${m.title}">
          <img src="${m.poster}" alt="${m.title}" loading="lazy" onerror="this.style.background='#333'" />
          <div class="src-label">${m.title}</div>
        </div>
      `).join('');
        }
    }

    searchBtn.addEventListener('click', () => {
        navSearch.classList.toggle('open');
        if (navSearch.classList.contains('open')) { searchInput?.focus(); }
        else { overlay?.classList.remove('open'); }
    });

    searchInput?.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => performSearch(searchInput.value), 250);
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            navSearch.classList.remove('open');
            overlay?.classList.remove('open');
        }
    });

    // Close overlay on backdrop click
    overlay?.addEventListener('click', e => {
        if (e.target === overlay) { overlay.classList.remove('open'); navSearch.classList.remove('open'); }
    });
}

/* ============================================================
   PROFILE DROPDOWN
   ============================================================ */
function initProfileDropdown() {
    const profile = document.getElementById('navProfile');
    const toggle = document.getElementById('profileToggle');
    const nameEl = document.getElementById('profileName');
    if (!profile || !toggle) return;
    // Show active profile name
    const activeName = localStorage.getItem('nf_active_profile') || 'Portfolio User';
    if (nameEl) nameEl.textContent = activeName;
    toggle.addEventListener('click', e => { e.stopPropagation(); profile.classList.toggle('open'); });
    document.addEventListener('click', e => { if (!profile.contains(e.target)) profile.classList.remove('open'); });
}

/* ============================================================
   ROW SCROLL ARROWS
   ============================================================ */
function initRowArrows() {
    document.querySelectorAll('.slider-wrapper').forEach(wrapper => {
        const slider = wrapper.querySelector('.row-slider');
        const leftArr = wrapper.querySelector('.slider-arrow.left');
        const rightArr = wrapper.querySelector('.slider-arrow.right');
        if (!slider) return;
        const amount = () => slider.clientWidth * 0.75;
        leftArr?.addEventListener('click', () => slider.scrollBy({ left: -amount(), behavior: 'smooth' }));
        rightArr?.addEventListener('click', () => slider.scrollBy({ left: amount(), behavior: 'smooth' }));
    });
}

/* ============================================================
   MY LIST BUTTONS
   ============================================================ */
function initMyListButtons() {
    function updateBtn(id) {
        const inList = isInMyList(id);
        document.querySelectorAll(`.hc-add[data-id="${id}"]`).forEach(btn => {
            btn.classList.toggle('added', inList);
            btn.title = inList ? 'Remove from My List' : 'Add to My List';
            btn.innerHTML = inList
                ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>'
                : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>';
        });
    }
    document.querySelectorAll('.hc-add[data-id]').forEach(btn => {
        updateBtn(btn.dataset.id);
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const added = toggleMyList(btn.dataset.id);
            updateBtn(btn.dataset.id);
            const movie = MOVIES[btn.dataset.id];
            showToast(added ? `Added to My List` : `Removed from My List`, added ? 'success' : 'remove');
        });
    });
}

/* ============================================================
   BILLBOARD AUTO-ROTATION
   ============================================================ */
let billboardTimer = null;
let currentBillboard = 0;

function setBillboard(idx) {
    const d = BILLBOARD_DATA[idx];
    const bg = document.getElementById('billboard');
    const logo = document.getElementById('billboardLogo');
    const titleText = document.getElementById('billboardTitleText');
    const matchEl = document.getElementById('billboardMatch');
    const badge1 = document.getElementById('billboardBadge1');
    const badge2 = document.getElementById('billboardBadge2');
    const badge3 = document.getElementById('billboardBadge3');
    const descEl = document.getElementById('billboardDesc');
    const moreBtn = document.getElementById('billboardMoreInfo');

    if (bg) bg.style.backgroundImage = `url('${d.bg}')`;
    if (logo) {
        if (d.logo) { logo.src = d.logo; logo.style.display = ''; if (titleText) titleText.style.display = 'none'; }
        else { logo.style.display = 'none'; if (titleText) { titleText.style.display = 'block'; titleText.textContent = d.title; } }
    }
    if (matchEl) matchEl.textContent = `${d.match}% Match`;
    if (badge1) badge1.textContent = d.badge1;
    if (badge2) badge2.textContent = d.badge2;
    if (badge3) badge3.textContent = d.badge3;
    if (descEl) descEl.textContent = d.desc;
    if (moreBtn) moreBtn.dataset.movie = d.id;

    // Update dots
    document.querySelectorAll('.bill-dot').forEach((dot, i) => dot.classList.toggle('active', i === idx));

    // Fade in content
    const content = document.querySelector('.billboard-content');
    if (content) { content.style.opacity = '0'; setTimeout(() => { content.style.transition = 'opacity 0.7s'; content.style.opacity = '1'; }, 50); }
}

function initBillboardRotation() {
    if (!document.getElementById('billboard')) return;

    // Build indicator dots
    const indicators = document.querySelector('.billboard-indicators');
    if (indicators) {
        indicators.innerHTML = BILLBOARD_DATA.map((_, i) =>
            `<button class="bill-dot ${i === 0 ? 'active' : ''}" aria-label="Show ${i + 1}" data-idx="${i}"></button>`
        ).join('');
        indicators.querySelectorAll('.bill-dot').forEach(dot => {
            dot.addEventListener('click', () => {
                clearInterval(billboardTimer);
                currentBillboard = Number(dot.dataset.idx);
                setBillboard(currentBillboard);
                startBillboardTimer();
            });
        });
    }

    function startBillboardTimer() {
        billboardTimer = setInterval(() => {
            currentBillboard = (currentBillboard + 1) % BILLBOARD_DATA.length;
            setBillboard(currentBillboard);
        }, 7000);
    }
    startBillboardTimer();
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

    document.getElementById('modalTitle').textContent = movie.title || '';
    document.getElementById('modalDesc').textContent = movie.desc || '';
    document.getElementById('modalDirector').textContent = movie.director || '';
    document.getElementById('modalYear').textContent = movie.year || '';
    document.getElementById('modalRating').textContent = movie.rating || '';
    document.getElementById('modalCast').textContent = movie.cast || '';
    document.getElementById('modalGenres').textContent = movie.genres || '';

    const heroImg = document.getElementById('modalHeroImg');
    heroImg.src = movie.img || movie.poster || '';
    heroImg.alt = movie.title || '';

    const similarGrid = document.getElementById('modalSimilar');
    similarGrid.innerHTML = (movie.similar || []).map(s => `
    <div class="similar-card" onclick="openModal(${ALL_MOVIES_LIST.find(m => m.title === s.title)?.id || 0})">
      <img src="${s.img}" alt="${s.title}" loading="lazy" />
      <div class="similar-card-body"><div class="similar-card-title">${s.title}</div></div>
    </div>`).join('');

    const addBtn = document.getElementById('modalAddBtn');
    const updateAddBtn = () => {
        const inList = isInMyList(movieId);
        addBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="white">${inList ? '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>' : '<path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z"/>'
            }</svg> ${inList ? 'In My List' : 'My List'}`;
    };
    updateAddBtn();
    addBtn.onclick = () => { const added = toggleMyList(movieId); updateAddBtn(); showToast(added ? 'Added to My List' : 'Removed from My List', added ? 'success' : 'remove'); };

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
    if (!modal) return;
    document.getElementById('modalClose')?.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    document.getElementById('billboardMoreInfo')?.addEventListener('click', () => openModal(BILLBOARD_DATA[currentBillboard]?.id || 0));

    document.querySelectorAll('.hc-info[data-movie]').forEach(btn => {
        btn.addEventListener('click', e => { e.stopPropagation(); openModal(Number(btn.dataset.movie)); });
    });
    document.querySelectorAll('.movie-card[data-movie]').forEach(card => {
        card.addEventListener('click', e => { if (!e.target.closest('button')) openModal(Number(card.dataset.movie)); });
    });
}

/* ============================================================
   PROFILE NAME in nav
   ============================================================ */
function initProfileName() {
    const el = document.getElementById('profileName');
    if (el) el.textContent = (localStorage.getItem('nf_active_profile') || 'P')[0].toUpperCase();
}

/* ============================================================
   INIT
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
    initContinueWatching();
    initBillboardRotation();
    initBackToTop();
    initProfileName();
});
