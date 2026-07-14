// Select the button
const button = document.querySelector("button");

// Select the paragraph
const paragraph = document.querySelector("p");

// Add a click event listener
button.addEventListener("click", function () {
    paragraph.textContent = "The button was clicked!";
});