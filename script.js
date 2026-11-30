const display = document.getElementById("display");
const change_button = document.getElementById("change-button");

function change_display() {
    console.log("Button pressed");
    display.classList.toggle("darkmode");
}

change_button.addEventListener("click", change_display);