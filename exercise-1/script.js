const button = document.querySelector("button");

const p = document.getElementById("target");

button.addEventListener("click", () => p.classList.toggle("myStyle"));
button.addEventListener("mouseenter", () => (p.style.fontSize = "1.5em"));
button.addEventListener("mouseleave", () => (p.style.fontSize = "1em"));
