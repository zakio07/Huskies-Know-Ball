// popup that explains football words
const popup = document.getElementById("popup");
const words = document.querySelectorAll(".word");

words.forEach(function (word) {
  word.addEventListener("click", function (event) {
    popup.innerHTML = "<b>" + word.textContent + "</b><br>" + word.dataset.def;
    popup.style.left = event.pageX + "px";
    popup.style.top = event.pageY + 15 + "px";
    popup.style.display = "block";
    event.stopPropagation();
  });
});

// click anywhere else to close the popup
document.addEventListener("click", function () {
  popup.style.display = "none";
});

// search bar on the terminology page
const search = document.getElementById("search");

if (search) {
  search.addEventListener("input", function () {
    const text = search.value.toLowerCase();
    const terms = document.querySelectorAll(".term");

    terms.forEach(function (term) {
      if (term.textContent.toLowerCase().includes(text)) {
        term.style.display = "block";
      } else {
        term.style.display = "none";
      }
    });
  });
}

// daily trivia
const answers = document.querySelectorAll(".answer");
const result = document.getElementById("result");

answers.forEach(function (button) {
  button.addEventListener("click", function () {
    answers.forEach(function (b) {
      b.disabled = true;
      if (b.dataset.correct === "yes") {
        b.classList.add("right");
      }
    });

    if (button.dataset.correct === "yes") {
      result.textContent = "Correct! Someone broke a rule and their team loses yards.";
    } else {
      button.classList.add("wrong");
      result.textContent = "Not quite. A yellow flag means a penalty.";
    }
  });
});

// forum posts
const form = document.getElementById("post-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const box = document.getElementById("post-text");

    if (box.value.trim() === "") {
      return;
    }

    const post = document.createElement("div");
    post.className = "post";
    post.innerHTML = "<b>you</b> <small>just now</small><p></p>";
    post.querySelector("p").textContent = box.value;

    document.getElementById("posts").prepend(post);
    box.value = "";
  });
}

// Rules, Positions and Statistics popups on the home page
const infoButtons = document.querySelectorAll(".info-button");

infoButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById(button.dataset.box).style.display = "block";
  });
});

const closeButtons = document.querySelectorAll(".close-button");

closeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    button.parentElement.style.display = "none";
  });
});
