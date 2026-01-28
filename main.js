const clickCircle = document.getElementById("Click");
clickCircle.addEventListener("click", (e) => {
    const rect = clickCircle.getBoundingClientRect();

    const idxX = e.clientX - rect.left;
    const idxY = e.clientY - rect.top;

    const circle = document.createElement("span");
    circle.classList.add("circle");

    circle.style.top = idxY + "px";
    circle.style.left = idxX + "px";

    clickCircle.appendChild(circle);

    setTimeout(() => circle.remove(), 500);
});
