function toggleDetails() {
    const extra = document.getElementById("extra");
    const button = document.querySelector("button");

    if (extra.style.display === "block") {
        extra.style.display = "none";
        button.textContent = "Show Details";
    } else {
        extra.style.display = "block";
        button.textContent = "Hide Details";
    }
}
