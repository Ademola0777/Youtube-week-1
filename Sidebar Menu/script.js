const toggle = document.getElementById("header-toggle");
const sidebar = document.getElementById("sidebar");
const sidebarLink = document.querySelectorAll(".sidebar-list a");
const header = document.getElementById("header");
const main = document.getElementById("main");

const themeButton = document.getElementById("theme-button");
const darkTheme = 'dark-theme';
const iconTheme = 'bi-moon-stars-fill'

const showSidebar = () => {
  if (toggle && sidebar && header && main) {
    toggle.addEventListener("click", () => {
      sidebar.classList.toggle("show-sidebar")
      // adding header padding
      header.classList.toggle('left-pd')
      // adding padding main
      main.classList.toggle('left-pd')
    });
  }
};

showSidebar();

const linkColor = function() {
  sidebarLink.forEach(i => i.classList.remove("active-link"));
  this.classList.add("active-link");
};

sidebarLink.forEach(i => i.addEventListener("click", linkColor));

const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'bi-moon-stars-fill' : 'bi-brightness-high-fill'



if (selectedTheme) {
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
    themeButton.classList[selectedIcon === 'bi-moon-stars-fill' ? 'add' : 'remove'](iconTheme)
    themeButton.classList[selectedIcon === 'bi-moon-stars-fill' ? 'remove' : 'add']('bi-brightness-high-fill')
}

themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    themeButton.classList.toggle('bi-brightness-high-fill')

    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())

    
})