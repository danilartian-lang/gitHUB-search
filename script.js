const searchInput = document.querySelector(".search-input");
const autocomplete = document.querySelector(".autocomplete");
const repositoryList = document.querySelector(".repository-list");

const inputError = document.createElement("p");

const addedIds = [];
const debouncedSearch = debounce(searchRepository, 500);

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim();
  inputError.textContent = "";

  debouncedSearch(query);

  if (query === "") {
    debouncedSearch.cancel();
    autocomplete.textContent = "";
    return;
  }
});

async function searchRepository(query) {
  try {
    if (query === "") {
      return;
    }

    const response = await fetch(
      `https://api.github.com/search/repositories?q=${query}&per_page=5`,
    );
    if (!response.ok) {
      throw new Error(response.status);
    }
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
  } catch (error) {
    inputError.textContent = error.message;
    searchInput.after(inputError);
  }
}

function addRepository(repository) {
  const li = document.createElement("li");

  li.textContent = `Name: ${repository.name}
    Owner: ${repository.owner.login}
    Stars: ${repository.stargazers_count}`;
  if (!addedIds.includes(repository.id)) {
    repositoryList.append(li);
    addedIds.push(repository.id);
  }
  const button = document.createElement("button");
  button.textContent = "x";

  li.append(button);

  button.addEventListener("click", () => {
    li.remove();
    const index = addedIds.indexOf(repository.id);
    if (index >= 0) {
      addedIds.splice(index, 1);
    }
  });
}

function debounce(fn, delay) {
  let timer;

  const debounced = function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };

  debounced.cancel = function () {
    clearTimeout(timer);
  };
  return debounced;
}
