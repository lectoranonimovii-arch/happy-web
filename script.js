const btnNo = document.querySelector(".btn-no");
const body = document.body;

btnNo.addEventListener("mouseenter", () => {
    const maxX = body.clientWidth - btnNo.offsetWidth;
    const maxY = body.clientHeight - btnNo.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    btnNo.style.left = `${randomX}px`;
    btnNo.style.top = `${randomY}px`;
});

/* show modal */
const btnSi = document.querySelector(".btn-si");
const alertBox = document.querySelector(".alert");

btnSi.addEventListener("click", (e) => {
    e.preventDefault();
    alertBox.classList.remove("hidden");
});

alertBox.addEventListener("click", (e) => {
    if (e.target === alertBox) {
        alertBox.classList.add("hidden");
    }
});

/* Video */
// const videoBtn = document.querySelector(".video-btn");
// const videoContainer = document.querySelector(".video-container");

// videoBtn.addEventListener("click", () => {
//     videoContainer.classList.remove("hidden");
//     videoBtn.style.display = "none";
// });

document.getElementById("openVideo").addEventListener("click", () => {
    window.open("https://youtu.be/9LUBKnZWM4Q", "_blank");
});