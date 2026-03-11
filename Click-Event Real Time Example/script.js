const title = document.getElementById("title");
const button = document.getElementById("stop-btn");

button.addEventListener("click", () => {
    title.innerText = "Alarm Stopped";
})