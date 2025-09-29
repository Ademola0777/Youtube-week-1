const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");

const showMenu = () => {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show-menu");
    navToggle.classList.toggle("active");
  });
};

showMenu();
