const inputSearch = document.querySelectorAll(".search");

function validateUser() {
  return window.matchMedia("(max-width: 800px)").matches;
}

function formatText() {
  return validateUser()
    ? inputSearch[1].value.toLowerCase().trim()
    : inputSearch[0].value.toLowerCase().trim();
}

function filterData() {
  const cardEvents = document.querySelectorAll(".card-eventos");
  const titleEvents = document.querySelectorAll(".card-titulo");

  const context = formatText();

  titleEvents.forEach((title, index) => {
    if (title.textContent.toLowerCase().trim().includes(context)) {
      cardEvents[index].style.display = "block";
    } else {
      cardEvents[index].style.display = "none";
    }
  });
}

inputSearch.forEach((active) => {
  active.addEventListener("input", filterData);
});
