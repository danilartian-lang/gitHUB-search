const searchInput = document.querySelector(".search-input");
const autocomplete = document.querySelector(".autocomplete");
const repositoryList = document.querySelector(".repository-list");

const debouncedSearch = debounce(searchRepository, 500);

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim();

  debouncedSearch(query);

  if (query === "") {
    autocomplete.textContent = "";
    return;
  }
});

async function searchRepository(query) {
  if (query === "") {
    return;
  }

  const response = await fetch(
    `https://api.github.com/search/repositories?q=${query}&per_page=5`,
  );

  const data = await response.json();

  autocomplete.textContent = "";

  data.items.forEach((repository) => {
    const li = document.createElement("li");
    li.textContent = repository.name;
    autocomplete.append(li);

    li.addEventListener("click", () => {
      addRepository(repository);
      searchInput.value = "";
      autocomplete.textContent = "";
      console.log(repository);
    });
  });

  console.log(data.items);
}

function addRepository(repository) {
  const li = document.createElement("li");

  li.textContent = `Name: ${repository.name}
    Owner: ${repository.owner.login}
    Stars: ${repository.stargazers_count}`;

  repositoryList.append(li);

  const button = document.createElement("button");
  button.textContent = "x";

  li.append(button);

  button.addEventListener("click", () => {
    li.remove();
  });
}

function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}