const searchInput = document.querySelector(".search-input");
const autocomplete = document.querySelector(".autocomplete");
const repositoryList = document.querySelector(".repository-list");

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim();
  if (query === "") {
    autocomplete.textContent = "";
    return;
  }

  searchRepository(query);
});

async function searchRepository(query) {
  const response = await fetch(
    `https://api.github.com/search/repositories?q=${query}&per_page=5`,
  );
  const data = await response.json();
  console.log(data.items);
}
