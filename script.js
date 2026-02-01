const btn = document.getElementById("btn");
const menu = document.getElementById("divb");
const nav = document.querySelector(".nav");

// Toggle mobile menu
btn.addEventListener("click", () => {
    menu.classList.toggle("active");
    // Change hamburger appearance if you want to add animation later
});

// Close mobile menu when clicking link
document.querySelectorAll(".ulb a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

// Navbar scroll effect
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        nav.style.padding = "0.5rem 0";
        nav.style.background = "rgba(10, 15, 25, 0.95)";
    } else {
        nav.style.padding = "0";
        nav.style.background = "rgba(15, 23, 34, 0.8)";
    }
});

// Let's Go Button interaction
document.getElementById("letsgo").addEventListener("click", () => {
    window.scrollTo({
        top: document.getElementById("about").offsetTop - 80,
        behavior: "smooth"
    });
});
function copyID() {
  const uidText = document.getElementById("copyUid").innerText;
  const btnText = document.getElementById("copyText");

  navigator.clipboard.writeText(uidText).then(() => {
    btnText.innerText = "COPIED!";
    setTimeout(() => {
      btnText.innerText = "COPY ID";
    }, 2000);
  });
}