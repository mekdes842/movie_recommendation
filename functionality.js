const movies = [
    {
        title: "Inception",
        category: "Sci-Fi • Thriller",
        image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=800"
    },
    {
        title: "Interstellar",
        category: "Sci-Fi • Space",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800"
    },
    {
        title: "The Batman",
        category: "Action • Crime",
        image: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=800"
    },
    {
        title: "Avengers",
        category: "Action • Superhero",
        image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=800"
    }
];

const container = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");


// LOAD MOVIES INTO YOUR EXISTING HTML STRUCTURE
function loadMovies(list) {

    container.innerHTML = "";

    list.forEach(movie => {

        container.innerHTML += `
        <div class="movie-card">

            <img src="${movie.image}" />

            <div class="movie-info">

                <h2>${movie.title}</h2>
                <p>${movie.category}</p>

                <!-- STARS (uses your existing HTML) -->
                <div class="stars">
                    <span onclick="rate(this)">⭐️</span>
                    <span onclick="rate(this)">⭐️</span>
                    <span onclick="rate(this)">⭐️</span>
                    <span onclick="rate(this)">⭐️</span>
                    <span onclick="rate(this)">⭐️</span>
                </div>

                <div class="buttons">

                    <button class="recommend"
                        onclick="recommend('${movie.title}')">
                        Recommend
                    </button>

                    <button class="favorite"
                        onclick="toggleFavorite(this)">
                        ❤️ Favorite
                    </button>

                </div>

            </div>

        </div>
        `;
    });
}

// initial load
loadMovies(movies);


// SEARCH FUNCTION
searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(value)
    );

    loadMovies(filtered);
});


// RECOMMEND BUTTON
function recommend(title) {
    alert(title + " is recommended for you 🍿");
}


// FAVORITE BUTTON
function toggleFavorite(btn) {

    btn.classList.toggle("active");

    if (btn.classList.contains("active")) {
        btn.innerText = "💚 Added";
    } else {
        btn.innerText = "❤️ Favorite";
    }
}


// STAR RATING
function rate(star) {

    const stars = star.parentElement.children;

    const index = Array.from(stars).indexOf(star);

    for (let i = 0; i < stars.length; i++) {
        stars[i].style.opacity = i <= index ? "1" : "0.3";
    }
}
