const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");
const statusText = document.getElementById("statusText");

const suggestButtons = document.querySelectorAll(".suggest-btn");

async function searchMovie(movieName) {
  if (movieName.trim() === "") {
    statusText.innerHTML = "Carian masih berjalan";
    movieContainer.innerHTML = "";
    return;
  }

  statusText.innerHTML = "Loading...";
  movieContainer.innerHTML = "";

  try {
    const response = await fetch(
      `https://api.tvmaze.com/search/shows?q=${movieName}`,
    );

    const data = await response.json();

    if (data.length === 0) {
      statusText.innerHTML = "Movie not found.";
      return;
    }

    statusText.innerHTML = `Dijumpai ${data.length} hasil untuk "${movieName}"`;

    data.forEach((item) => {
      const show = item.show;

      const poster = show.image
        ? show.image.medium
        : "https://via.placeholder.com/210x295?text=No+Image";

      const premiered = show.premiered ? show.premiered.split("-")[0] : "N/A";

      const genre = show.genres[0] || "Unknown";

      movieContainer.innerHTML += `
        <div class="movie-card">
          <img src="${poster}" alt="${show.name}">

          <div class="movie-info">
            <h3>${show.name}</h3>

            <div class="movie-bottom">
              <span>${genre}</span>
              <span>${premiered}</span>
            </div>
          </div>
        </div>
      `;
    });
  } catch (error) {
    statusText.innerHTML = "Ralat semasa mendapatkan data.";
    console.log(error);
  }
}

searchBtn.addEventListener("click", () => {
  searchMovie(searchInput.value);
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchMovie(searchInput.value);
  }
});

suggestButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const movieName = button.innerText;

    searchInput.value = movieName;

    searchMovie(movieName);
  });
});
