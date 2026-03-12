let menuBtn = document.getElementById("btnMenu");
let mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});