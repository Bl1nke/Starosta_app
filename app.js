const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();    

const starostaBtn = document.getElementById("starosta-btn");
const studBtn = document.getElementById("stud-btn");

starostaBtn.addEventListener("click", () => {
    alert("Вы вошли как староста");
});

studBtn.addEventListener("click", () => {
    alert("Вы вошли как студент");
});